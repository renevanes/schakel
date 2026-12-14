package nl.esape.schakel;

import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;

import java.util.Locale;

/**
 * Voorlezen in de app. De WebView van Android kent geen speechSynthesis, dus leest de app zelf voor
 * met de stem van het toestel (TextToSpeech), ook zonder internet. Kiest de beste stem die er is.
 * Als het voorlezen klaar of gestopt is, roept de app window.schakelSpeechDone() aan in de site.
 */
final class Speaker {
    private final MainActivity act;
    private TextToSpeech tts;
    private volatile boolean ready;
    private String pendingText, pendingLang;
    private volatile int count;

    Speaker(MainActivity a) { act = a; }

    private void init() {
        if (tts != null) return;
        tts = new TextToSpeech(act.getApplicationContext(), status -> {
            ready = status == TextToSpeech.SUCCESS;
            if (!ready) { done(); return; }
            tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                @Override public void onStart(String id) { }
                @Override public void onDone(String id) { if (current(id)) done(); }
                @Override @SuppressWarnings("deprecation") public void onError(String id) { if (current(id)) done(); }
                @Override public void onStop(String id, boolean interrupted) { if (current(id)) done(); }
            });
            if (pendingText != null) { String t = pendingText, l = pendingLang; pendingText = null; say(t, l); }
        });
    }

    private boolean current(String id) { return ("schakel-" + count).equals(id); }

    private void done() { act.js("window.schakelSpeechDone && window.schakelSpeechDone()"); }

    /** De beste stem voor deze taal: zonder internet, hoge kwaliteit, liefst de eigen regio. */
    private void pickVoice(Locale want) {
        Voice best = null; int top = -1;
        try {
            for (Voice v : tts.getVoices()) {
                Locale l = v.getLocale();
                if (!l.getLanguage().equals(want.getLanguage())) continue;
                if (v.getFeatures() != null && v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
                int s = v.getQuality() / 10;
                if (want.getCountry().equals(l.getCountry())) s += 100;
                if (!v.isNetworkConnectionRequired()) s += 50;
                if (s > top) { top = s; best = v; }
            }
        } catch (RuntimeException e) { best = null; }
        if (best != null) tts.setVoice(best); else tts.setLanguage(want);
    }

    synchronized void say(String text, String lang) {
        init();
        if (!ready) { pendingText = text; pendingLang = lang; return; }
        pickVoice("en".equals(lang) ? Locale.UK : new Locale("nl", "NL"));
        tts.setSpeechRate(0.95f);
        count++;
        Bundle p = new Bundle();
        tts.speak(text, TextToSpeech.QUEUE_FLUSH, p, "schakel-" + count);
    }

    synchronized void stop() { pendingText = null; if (tts != null && ready) tts.stop(); }

    boolean speaking() { return tts != null && ready && tts.isSpeaking(); }

    void shutdown() { if (tts != null) { tts.shutdown(); tts = null; ready = false; } }
}
