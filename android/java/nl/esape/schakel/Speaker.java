package nl.esape.schakel;

import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;

import org.json.JSONArray;
import org.json.JSONException;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Locale;
import java.util.MissingResourceException;

/**
 * Voorlezen in de app. De WebView van Android kent geen speechSynthesis, dus leest de app zelf voor
 * met de stem van het toestel (TextToSpeech), ook zonder internet. Kiest de stem die je koos, of de beste die er is.
 * Bij elke zin roept de app window.schakelSpeechAt(n) aan (meelichten), en aan het eind window.schakelSpeechDone().
 */
final class Speaker {
    private final MainActivity act;
    private TextToSpeech tts;
    private volatile boolean ready;
    private Runnable pending;
    private volatile int count;
    private volatile int parts;

    Speaker(MainActivity a) { act = a; }

    private synchronized void init() {
        if (tts != null) return;
        tts = new TextToSpeech(act.getApplicationContext(), status -> {
            ready = status == TextToSpeech.SUCCESS;
            if (!ready) { done(); return; }
            tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                @Override public void onStart(String id) { int n = part(id); if (n >= 0) act.js("window.schakelSpeechAt && window.schakelSpeechAt(" + n + ")"); }
                @Override public void onDone(String id) { if (part(id) == parts - 1) done(); }
                @Override @SuppressWarnings("deprecation") public void onError(String id) { if (part(id) >= 0) done(); }
                @Override public void onStop(String id, boolean interrupted) { if (part(id) >= 0) done(); }
            });
            Runnable r;
            synchronized (Speaker.this) { r = pending; pending = null; }
            if (r != null) r.run();
        });
    }

    /** Het nummer van de zin bij deze id, of -1 als hij bij een eerder voorleesbeurt hoort. */
    private int part(String id) {
        String pre = "schakel-" + count + "-";
        if (id == null || !id.startsWith(pre)) return -1;
        try { return Integer.parseInt(id.substring(pre.length())); } catch (NumberFormatException e) { return -1; }
    }

    private void done() { act.js("window.schakelSpeechDone && window.schakelSpeechDone()"); }

    private static Locale locale(String lang) { return "en".equals(lang) ? Locale.UK : new Locale("nl", "NL"); }

    /** De stemmen in deze taal die op dit toestel staan, de beste eerst. */
    private List<Voice> voiceList(Locale want) {
        List<Voice> out = new ArrayList<>();
        try {
            for (Voice v : tts.getVoices()) {
                if (!same(v.getLocale(), want)) continue;
                if (v.getFeatures() != null && v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
                out.add(v);
            }
        } catch (RuntimeException e) { return out; }
        Collections.sort(out, (a, b) -> score(b, want) - score(a, want));
        return out;
    }

    /** Dezelfde taal, ook als een stem hem in drie letters schrijft (nld in plaats van nl). */
    private static boolean same(Locale a, Locale b) {
        if (a.getLanguage().equals(b.getLanguage())) return true;
        try { return a.getISO3Language().equals(b.getISO3Language()); } catch (MissingResourceException e) { return false; }
    }

    private static int score(Voice v, Locale want) {
        int s = v.getQuality() / 10;
        if (want.getCountry().equals(v.getLocale().getCountry())) s += 100;
        if (!v.isNetworkConnectionRequired()) s += 50;
        return s;
    }

    /** Kiest de stem. Geeft false als het toestel deze taal niet kan: dan lezen we niet voor met een stem in een andere taal. */
    private boolean pickVoice(Locale want, String chosen) {
        List<Voice> list = voiceList(want);
        Voice pick = list.isEmpty() ? null : list.get(0);
        for (Voice v : list) if (v.getName().equals(chosen)) pick = v;
        if (pick != null && tts.setVoice(pick) == TextToSpeech.SUCCESS) return true;
        return tts.setLanguage(want) >= TextToSpeech.LANG_AVAILABLE;
    }

    /** Leest de zinnen na elkaar voor. */
    synchronized void sayParts(List<String> texts, String lang, float rate, String voice) {
        init();
        if (!ready) { pending = () -> sayParts(texts, lang, rate, voice); return; }
        if (!pickVoice(locale(lang), voice == null ? "" : voice)) { act.js("window.schakelSpeechNoVoice ? window.schakelSpeechNoVoice() : window.schakelSpeechDone && window.schakelSpeechDone()"); return; }
        tts.setSpeechRate(Math.max(0.5f, Math.min(2f, rate)));
        count++;
        parts = texts.size();
        for (int n = 0; n < texts.size(); n++)
            tts.speak(texts.get(n), n == 0 ? TextToSpeech.QUEUE_FLUSH : TextToSpeech.QUEUE_ADD, new Bundle(), "schakel-" + count + "-" + n);
    }

    void say(String text, String lang) { sayParts(Collections.singletonList(text), lang, 0.95f, ""); }

    void sayJson(String json, String lang, float rate, String voice) {
        List<String> texts = new ArrayList<>();
        try {
            JSONArray a = new JSONArray(json);
            for (int i = 0; i < a.length() && i < 500; i++) texts.add(a.getString(i));
        } catch (JSONException e) { return; }
        if (!texts.isEmpty()) sayParts(texts, lang, rate, voice);
    }

    /** Namen van de stemmen als JSON-lijst. Leeg zolang de stem van het toestel nog opstart. */
    synchronized String voices(String lang) {
        init();
        JSONArray a = new JSONArray();
        if (ready) for (Voice v : voiceList(locale(lang))) a.put(v.getName());
        return a.toString();
    }

    synchronized void stop() { pending = null; if (tts != null && ready) tts.stop(); }

    boolean speaking() { return tts != null && ready && tts.isSpeaking(); }

    synchronized void shutdown() { if (tts != null) { tts.shutdown(); tts = null; ready = false; } }
}
