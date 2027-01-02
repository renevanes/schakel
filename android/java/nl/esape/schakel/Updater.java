package nl.esape.schakel;

import android.app.PendingIntent;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.content.pm.PackageInstaller;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;

import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.KeyFactory;
import java.security.MessageDigest;
import java.security.PublicKey;
import java.security.Signature;
import java.security.spec.X509EncodedKeySpec;
import java.util.Arrays;
import java.util.UUID;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;

/**
 * Werkt Schakel bij vanaf GitHub (app/update.json in de repository renevanes/schakel):
 *  - de site zelf (web.zip) wordt gedownload, gecontroleerd en de volgende keer gebruikt,
 *  - een nieuwe app (APK) wordt aangeboden als de Android-code is veranderd.
 * Een update zonder geldige handtekening wordt geweigerd.
 */
final class Updater {
    static final String BASE = "https://raw.githubusercontent.com/renevanes/schakel/main/app/";
    /** Wordt bij het bouwen ingevuld door scripts/app-uitbrengen.mjs; gaat omhoog als de Android-code verandert. */
    static final int NATIVE_LEVEL = 1;
    /** Publieke helft van de sleutel waarmee updates worden ondertekend (ECDSA P-256). */
    private static final String UPDATE_KEY = "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEkOm7gXJoMFtL7lTLsxzJF8ovb2+f7YkM0Q1DfkTp/O3F/aTLDy3Qaix6hFqG86aJK2aU/xsKAkQGe9j1b0fwNQ==";
    private static final String HOST = "raw.githubusercontent.com";
    private static final int MAX_JSON = 64 * 1024, MAX_WEB = 30 * 1024 * 1024, MAX_APK = 60 * 1024 * 1024, MAX_FILES = 10000;
    static final String ACTION_INSTALL_STATUS = "nl.esape.schakel.INSTALL_STATUS";

    interface Listener {
        void none(boolean manual);
        void failed(boolean manual);
        void webReady(String name, String notes);
        void apkAvailable(String name, String notes);
        void progress(int pct);
    }

    private final MainActivity act;
    private final SharedPreferences prefs;
    private final Listener out;
    private volatile String apkPath = null;
    private volatile boolean busy = false;

    Updater(MainActivity a, Listener l) {
        act = a;
        out = l;
        prefs = a.getSharedPreferences("updates", 0);
    }

    @SuppressWarnings("deprecation")
    long installedCode() {
        try {
            PackageInfo pi = act.getPackageManager().getPackageInfo(act.getPackageName(), 0);
            return Build.VERSION.SDK_INT >= 28 ? pi.getLongVersionCode() : pi.versionCode;
        } catch (PackageManager.NameNotFoundException e) {
            return 0;
        }
    }

    String installedName() {
        try { return act.getPackageManager().getPackageInfo(act.getPackageName(), 0).versionName; } catch (Exception e) { return "?"; }
    }

    File webDir() { return new File(act.getFilesDir(), "web"); }
    long webCode() { return prefs.getLong("webCode", 0); }

    /** De versie die je nu ziet: de gedownloade site als die nieuwer is dan de app, anders de ingebouwde. */
    String currentName() { return useDownloaded() ? prefs.getString("webName", installedName()) : installedName(); }

    /** Gebruik de gedownloade site alleen als hij compleet is en nieuwer dan wat in de app zit. */
    boolean useDownloaded() {
        if (webCode() <= installedCode()) return false;
        return new File(webDir(), "index.html").isFile();
    }

    /** Vergeet de gedownloade site, bijvoorbeeld als hij steeds vastloopt: de ingebouwde versie wordt weer gebruikt. */
    void dropWeb() {
        deleteTree(webDir());
        prefs.edit().remove("webCode").remove("webName").apply();
    }

    boolean shouldAutoCheck() { return System.currentTimeMillis() - prefs.getLong("lastCheck", 0) > 30 * 60 * 1000L; }

    void check(final boolean manual) {
        if (busy) return;
        busy = true;
        new Thread(() -> {
            try {
                prefs.edit().putLong("lastCheck", System.currentTimeMillis()).apply();
                JSONObject o = new JSONObject(new String(get(BASE + "update.json?t=" + System.currentTimeMillis(), null, MAX_JSON), StandardCharsets.UTF_8));
                long code = o.getLong("versionCode");
                String name = o.optString("versionName", "");
                String notes = o.optString("notes", "");
                if (code <= Math.max(installedCode(), webCode())) { out.none(manual); return; }
                if (o.optInt("nativeLevel", 1) > NATIVE_LEVEL) {
                    apkPath = safePath(o.getString("apk"));
                    out.apkAvailable(name, notes);
                    return;
                }
                byte[] zip = get(BASE + safePath(o.getString("web")) + "?v=" + code, null, MAX_WEB);
                if (!sha256(zip).equalsIgnoreCase(o.optString("webSha256", ""))) throw new Exception("checksum");
                if (!verify(zip, o.optString("webSig", ""))) throw new SecurityException("signature");
                File fresh = new File(act.getFilesDir(), "web-new");
                deleteTree(fresh);
                unzip(zip, fresh);
                if (!new File(fresh, "index.html").isFile()) throw new Exception("index");
                File old = new File(act.getFilesDir(), "web-old");
                deleteTree(old);
                if (webDir().exists() && !webDir().renameTo(old)) throw new Exception("rename");
                if (!fresh.renameTo(webDir())) throw new Exception("rename");
                deleteTree(old);
                prefs.edit().putLong("webCode", code).putString("webName", name).apply();
                out.webReady(name, notes);
            } catch (Exception e) {
                out.failed(manual);
            } finally {
                busy = false;
            }
        }).start();
    }

    void installApk() {
        final String path = apkPath;
        if (path == null || busy) return;
        PackageManager pm = act.getPackageManager();
        if (Build.VERSION.SDK_INT >= 26 && !pm.canRequestPackageInstalls()) {
            act.runOnUiThread(() -> act.startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + act.getPackageName()))));
            return;
        }
        busy = true;
        new Thread(() -> {
            try {
                byte[] apk = get(BASE + path + "?t=" + System.currentTimeMillis(), out::progress, MAX_APK);
                if (!sameApp(apk)) throw new SecurityException("apk");
                String token = UUID.randomUUID().toString();
                prefs.edit().putString("installToken", token).apply();
                PackageInstaller pi = pm.getPackageInstaller();
                PackageInstaller.SessionParams params = new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
                params.setAppPackageName(act.getPackageName());
                if (Build.VERSION.SDK_INT >= 31) params.setRequireUserAction(PackageInstaller.SessionParams.USER_ACTION_NOT_REQUIRED);
                int id = pi.createSession(params);
                try (PackageInstaller.Session s = pi.openSession(id)) {
                    try (OutputStream o = s.openWrite("update.apk", 0, apk.length)) {
                        o.write(apk);
                        s.fsync(o);
                    }
                    Intent i = new Intent(act, MainActivity.class).setAction(ACTION_INSTALL_STATUS).putExtra("token", token);
                    int flags = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0);
                    s.commit(PendingIntent.getActivity(act, 1, i, flags).getIntentSender());
                }
                out.progress(100);
            } catch (Exception e) {
                out.progress(-1);
            } finally {
                busy = false;
            }
        }).start();
    }

    /** Alleen statusberichten van onze eigen installatie worden vertrouwd. */
    boolean validInstallToken(String t) {
        String mine = prefs.getString("installToken", null);
        return mine != null && mine.equals(t);
    }

    interface Progress { void on(int pct); }

    private static void unzip(byte[] zip, File dir) throws Exception {
        String root = dir.getCanonicalPath() + File.separator;
        int files = 0;
        try (ZipInputStream z = new ZipInputStream(new ByteArrayInputStream(zip))) {
            ZipEntry e;
            byte[] buf = new byte[16384];
            while ((e = z.getNextEntry()) != null) {
                File f = new File(dir, e.getName());
                if (!f.getCanonicalPath().startsWith(root)) throw new SecurityException("zip path");   // geen bestanden buiten de map
                if (e.isDirectory()) { f.mkdirs(); continue; }
                if (++files > MAX_FILES) throw new SecurityException("zip size");
                f.getParentFile().mkdirs();
                try (OutputStream o = new FileOutputStream(f)) { int n; while ((n = z.read(buf)) > 0) o.write(buf, 0, n); }
            }
        }
    }

    static void deleteTree(File f) {
        if (f == null || !f.exists()) return;
        File[] kids = f.listFiles();
        if (kids != null) for (File k : kids) deleteTree(k);
        f.delete();
    }

    private static String safePath(String p) throws Exception {
        if (p == null || !p.matches("[A-Za-z0-9._/-]{1,100}") || p.contains("..") || p.startsWith("/")) throw new SecurityException("path");
        return p;
    }

    private static boolean verify(byte[] data, String sigB64) {
        try {
            if (sigB64 == null || sigB64.isEmpty()) return false;
            PublicKey key = KeyFactory.getInstance("EC").generatePublic(new X509EncodedKeySpec(android.util.Base64.decode(UPDATE_KEY, android.util.Base64.DEFAULT)));
            Signature v = Signature.getInstance("SHA256withECDSA");
            v.initVerify(key);
            v.update(data);
            return v.verify(android.util.Base64.decode(sigB64, android.util.Base64.DEFAULT));
        } catch (Exception e) {
            return false;
        }
    }

    /** De gedownloade APK moet deze zelfde app zijn, ondertekend met dezelfde sleutel. */
    @SuppressWarnings("deprecation")
    private boolean sameApp(byte[] apk) {
        File f = new File(act.getCacheDir(), "check.apk");
        try {
            try (OutputStream o = new FileOutputStream(f)) { o.write(apk); }
            PackageManager pm = act.getPackageManager();
            int flag = Build.VERSION.SDK_INT >= 28 ? PackageManager.GET_SIGNING_CERTIFICATES : PackageManager.GET_SIGNATURES;
            PackageInfo a = pm.getPackageArchiveInfo(f.getPath(), flag), me = pm.getPackageInfo(act.getPackageName(), flag);
            if (a == null || !act.getPackageName().equals(a.packageName)) return false;
            android.content.pm.Signature[] sa, sm;
            if (Build.VERSION.SDK_INT >= 28) {
                if (a.signingInfo == null || me.signingInfo == null) return false;
                sa = a.signingInfo.getApkContentsSigners();
                sm = me.signingInfo.getApkContentsSigners();
            } else { sa = a.signatures; sm = me.signatures; }
            return sa != null && sm != null && sa.length > 0 && Arrays.equals(sa, sm);
        } catch (Exception e) {
            return false;
        } finally {
            f.delete();
        }
    }

    private static byte[] get(String url, Progress p, int max) throws Exception {
        URL u = new URL(url);
        if (!"https".equals(u.getProtocol()) || !HOST.equals(u.getHost())) throw new SecurityException("host");
        HttpURLConnection c = (HttpURLConnection) u.openConnection();
        c.setInstanceFollowRedirects(false);
        c.setConnectTimeout(15000);
        c.setReadTimeout(30000);
        c.setUseCaches(false);
        c.setRequestProperty("Cache-Control", "no-cache");
        try {
            if (c.getResponseCode() != 200) throw new Exception("HTTP " + c.getResponseCode());
            if (c.getContentLength() > max) throw new SecurityException("size");
            try (InputStream in = c.getInputStream()) {
                ByteArrayOutputStream o = new ByteArrayOutputStream();
                byte[] buf = new byte[16384];
                int n, done = 0, last = -1, total = c.getContentLength();
                while ((n = in.read(buf)) > 0) {
                    o.write(buf, 0, n);
                    done += n;
                    if (done > max) throw new SecurityException("size");
                    if (p != null && total > 0) { int pct = (int) (done * 100L / total); if (pct != last && pct < 100) { last = pct; p.on(pct); } }
                }
                return o.toByteArray();
            }
        } finally {
            c.disconnect();
        }
    }

    private static String sha256(byte[] b) throws Exception {
        byte[] d = MessageDigest.getInstance("SHA-256").digest(b);
        StringBuilder sb = new StringBuilder();
        for (byte x : d) sb.append(String.format("%02x", x));
        return sb.toString();
    }
}
