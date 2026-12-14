package nl.esape.schakel;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.content.pm.PackageInstaller;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;
import android.window.OnBackInvokedCallback;
import android.window.OnBackInvokedDispatcher;

import java.io.File;
import java.io.FileInputStream;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

/**
 * Schakel als Android-app. De site zit in de app (assets/web) en wordt geserveerd vanaf het nep-adres
 * https://app.schakel.invalid/, zodat alles werkt zoals op het web: ook zonder internet.
 * Een gedownloade nieuwere versie (zie Updater) gaat voor. Links naar winkels openen in de browser.
 */
public class MainActivity extends Activity implements Updater.Listener {
    static final String HOST = "app.schakel.invalid";
    static final String START = "https://" + HOST + "/index.html";
    private static final int BG = Color.parseColor("#f4f6f8");
    private static final Map<String, String> MIME = new HashMap<>();
    static {
        MIME.put("html", "text/html"); MIME.put("js", "text/javascript"); MIME.put("css", "text/css"); MIME.put("json", "application/json");
        MIME.put("webmanifest", "application/manifest+json"); MIME.put("svg", "image/svg+xml"); MIME.put("png", "image/png"); MIME.put("webp", "image/webp");
        MIME.put("jpg", "image/jpeg"); MIME.put("woff2", "font/woff2"); MIME.put("woff", "font/woff"); MIME.put("glb", "model/gltf-binary"); MIME.put("txt", "text/plain"); MIME.put("mp4", "video/mp4");
    }

    private WebView web;
    private OnBackInvokedCallback backCallback;
    private File served;            // de map waaruit de site komt, of null voor de ingebouwde versie
    Updater updater;
    final Speaker speaker = new Speaker(this);
    private final boolean dutch = !"en".equals(Locale.getDefault().getLanguage());
    private String tr(String nl, String en) { return dutch ? nl : en; }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        updater = new Updater(this, this);

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(BG);
        getWindow().getDecorView().setBackgroundColor(BG);
        if (Build.VERSION.SDK_INT < 35) {
            getWindow().setStatusBarColor(BG);
            getWindow().setNavigationBarColor(BG);
        }
        if (Build.VERSION.SDK_INT >= 30 && getWindow().getInsetsController() != null) {
            int f = android.view.WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS | android.view.WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
            getWindow().getInsetsController().setSystemBarsAppearance(f, f);
        }

        web = new WebView(this);
        web.setBackgroundColor(BG);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setGeolocationEnabled(false);
        s.setSaveFormData(false);
        s.setJavaScriptCanOpenWindowsAutomatically(false);
        s.setSupportMultipleWindows(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setMediaPlaybackRequiresUserGesture(true);
        if (Build.VERSION.SDK_INT >= 26) s.setSafeBrowsingEnabled(true);
        s.setTextZoom(100);
        /* De site herkent de app hieraan: geen service worker nodig, en de knop Zoek naar updates verschijnt. */
        s.setUserAgentString(s.getUserAgentString() + " SchakelApp/" + updater.installedName());
        WebView.setWebContentsDebuggingEnabled(false);
        web.setWebViewClient(new Client(this));
        web.addJavascriptInterface(new Bridge(this), "SchakelApp");
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));
        setContentView(root);
        root.setOnApplyWindowInsetsListener(new InsetsHandler());
        if (Build.VERSION.SDK_INT >= 33) registerBack();

        load(savedInstanceState == null ? null : savedInstanceState.getString("url"));
        handleInstallStatus(getIntent());
    }

    /** Laadt de site: de gedownloade versie als die er is, anders de versie in de app. */
    void load(String url) {
        served = updater.useDownloaded() ? updater.webDir() : null;
        web.loadUrl(url != null && url.startsWith("https://" + HOST + "/") ? url : START);
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        if (web != null && web.getUrl() != null) out.putString("url", web.getUrl());
    }

    /** Eén bestand van de site, uit de gedownloade map of uit de app zelf. */
    WebResourceResponse serve(Uri u) {
        String path = u.getPath() == null || u.getPath().equals("/") ? "/index.html" : u.getPath();
        if (path.contains("..") || !path.matches("/[A-Za-z0-9._/-]{1,200}")) return notFound();
        String ext = path.substring(path.lastIndexOf('.') + 1).toLowerCase(Locale.ROOT);
        String mime = MIME.containsKey(ext) ? MIME.get(ext) : "application/octet-stream";
        try {
            InputStream in;
            File dir = served;
            if (dir != null) {
                File f = new File(dir, path.substring(1));
                if (!f.getCanonicalPath().startsWith(dir.getCanonicalPath() + File.separator)) return notFound();
                in = new FileInputStream(f);
            } else in = getAssets().open("web" + path);
            WebResourceResponse r = new WebResourceResponse(mime, mime.startsWith("text/") || mime.endsWith("json") || mime.endsWith("javascript") ? "utf-8" : null, in);
            Map<String, String> h = new HashMap<>();
            h.put("Cache-Control", "no-cache");
            r.setResponseHeaders(h);
            return r;
        } catch (Exception e) {
            return notFound();
        }
    }

    private static WebResourceResponse notFound() {
        WebResourceResponse r = new WebResourceResponse("text/plain", "utf-8", new java.io.ByteArrayInputStream(new byte[0]));
        r.setStatusCodeAndReasonPhrase(404, "Not Found");
        return r;
    }

    void js(String code) { runOnUiThread(() -> { if (web != null) web.evaluateJavascript(code, null); }); }

    /* ---------- Bijwerken ---------- */
    @Override public void none(boolean manual) { if (manual) toast(tr("Je hebt de nieuwste versie.", "You have the newest version.")); }
    @Override public void failed(boolean manual) { if (manual) toast(tr("Zoeken naar updates lukte niet. Probeer het later opnieuw.", "Checking for updates failed. Try again later.")); }
    @Override public void webReady(String name, String notes) {
        runOnUiThread(() -> {
            if (isFinishing()) return;
            new AlertDialog.Builder(this)
                .setTitle(tr("Schakel is bijgewerkt", "Schakel has been updated"))
                .setMessage(tr("Versie ", "Version ") + name + "\n\n" + notes)
                .setPositiveButton(tr("Nu verversen", "Reload now"), (d, w) -> load(web.getUrl()))
                .setNegativeButton(tr("Later", "Later"), null)
                .show();
        });
    }
    @Override public void apkAvailable(String name, String notes) {
        runOnUiThread(() -> {
            if (isFinishing()) return;
            new AlertDialog.Builder(this)
                .setTitle(tr("Nieuwe versie van de app", "New version of the app"))
                .setMessage(tr("Versie ", "Version ") + name + "\n\n" + notes + "\n\n" + tr("Deze versie vraagt een nieuwe installatie. Je voortgang blijft bewaard.", "This version needs a new installation. Your progress is kept."))
                .setPositiveButton(tr("Installeren", "Install"), (d, w) -> { toast(tr("Downloaden…", "Downloading…")); updater.installApk(); })
                .setNegativeButton(tr("Later", "Later"), null)
                .show();
        });
    }
    @Override public void progress(int pct) { if (pct < 0) toast(tr("Installeren lukte niet.", "Installing failed.")); }
    void toast(String msg) { runOnUiThread(() -> Toast.makeText(this, msg, Toast.LENGTH_LONG).show()); }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        handleInstallStatus(intent);
    }

    @SuppressWarnings("deprecation")
    private void handleInstallStatus(Intent intent) {
        if (intent == null || !Updater.ACTION_INSTALL_STATUS.equals(intent.getAction())) return;
        if (!updater.validInstallToken(intent.getStringExtra("token"))) return;
        int status = intent.getIntExtra(PackageInstaller.EXTRA_STATUS, -999);
        if (status == PackageInstaller.STATUS_PENDING_USER_ACTION) {
            Intent confirm = intent.getParcelableExtra(Intent.EXTRA_INTENT);
            if (confirm != null && (confirm.getFlags() & (Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION)) == 0) startActivity(confirm);
        } else if (status != PackageInstaller.STATUS_SUCCESS) progress(-1);
    }

    /* ---------- De WebView: eigen pagina's uit de app, de rest in de browser ---------- */
    static final class Client extends WebViewClient {
        static long lastCrash = 0;
        private final MainActivity act;
        Client(MainActivity a) { act = a; }

        @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            return u != null && "https".equals(u.getScheme()) && HOST.equals(u.getHost()) ? act.serve(u) : null;
        }
        private boolean leave(Uri u) {
            if (u != null && "https".equals(u.getScheme()) && HOST.equals(u.getHost())) return false;
            if (u != null && ("https".equals(u.getScheme()) || "mailto".equals(u.getScheme()))) {
                try { act.startActivity(new Intent(Intent.ACTION_VIEW, u).addCategory(Intent.CATEGORY_BROWSABLE)); } catch (Exception ignored) {}
            }
            return true;
        }
        @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { return leave(r.getUrl()); }
        @Override @SuppressWarnings("deprecation") public boolean shouldOverrideUrlLoading(WebView v, String url) { return leave(Uri.parse(url)); }
        @Override public boolean onRenderProcessGone(WebView v, android.webkit.RenderProcessGoneDetail d) {
            long now = System.currentTimeMillis();
            if (now - lastCrash < 60_000) { try { act.updater.dropWeb(); } catch (Exception ignored) {} }   // twee keer kort na elkaar: terug naar de ingebouwde versie
            lastCrash = now;
            act.recreate();
            return true;
        }
    }

    static final class InsetsHandler implements View.OnApplyWindowInsetsListener {
        @Override
        @SuppressWarnings("deprecation")
        public WindowInsets onApplyWindowInsets(View v, WindowInsets insets) {
            if (Build.VERSION.SDK_INT >= 30) {
                Insets i = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(i.left, i.top, i.right, i.bottom);
                return WindowInsets.CONSUMED;
            }
            v.setPadding(insets.getSystemWindowInsetLeft(), insets.getSystemWindowInsetTop(), insets.getSystemWindowInsetRight(), insets.getSystemWindowInsetBottom());
            return insets.consumeSystemWindowInsets();
        }
    }

    private void registerBack() {
        backCallback = this::handleBack;
        getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, backCallback);
    }
    private void handleBack() { if (web.canGoBack()) web.goBack(); else finish(); }
    @Override @SuppressWarnings("deprecation") public void onBackPressed() { handleBack(); }

    @Override
    protected void onPause() { super.onPause(); speaker.stop(); web.onPause(); }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
        if (updater.shouldAutoCheck()) updater.check(false);
    }

    @Override
    protected void onDestroy() {
        if (Build.VERSION.SDK_INT >= 33 && backCallback != null) getOnBackInvokedDispatcher().unregisterOnBackInvokedCallback(backCallback);
        speaker.shutdown();
        super.onDestroy();
    }

    /** Wat de site aan de app mag vragen. Alleen onze eigen pagina's kunnen hierbij: andere adressen openen in de browser. */
    static final class Bridge {
        private final MainActivity act;
        Bridge(MainActivity a) { act = a; }
        @JavascriptInterface public String version() { return act.updater.currentName(); }
        @JavascriptInterface public String appVersion() { return act.updater.installedName(); }
        @JavascriptInterface public void speak(String text, String lang) { if (text != null && text.length() <= 20000) act.speaker.say(text, lang); }
        @JavascriptInterface public void speakParts(String json, String lang, float rate, String voice) { if (json != null && json.length() <= 40000) act.speaker.sayJson(json, lang, rate, voice); }
        @JavascriptInterface public String voices(String lang) { return act.speaker.voices(lang); }
        @JavascriptInterface public void stopSpeaking() { act.speaker.stop(); }
        @JavascriptInterface public boolean isSpeaking() { return act.speaker.speaking(); }
        @JavascriptInterface public void checkUpdates() { act.toast(act.tr("Zoeken naar updates…", "Checking for updates…")); act.updater.check(true); }
    }
}
