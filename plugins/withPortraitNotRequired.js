const { withAndroidManifest } = require("@expo/config-plugins");

const FEATURE = "android.hardware.screen.portrait";

/**
 * Declares the portrait screen feature as optional on Android.
 *
 * `"orientation": "portrait"` puts `screenOrientation="portrait"` on the main
 * activity, and Android treats that as an implied
 * `<uses-feature android:name="android.hardware.screen.portrait" android:required="true"/>`.
 * Google Play then hides the app from devices that do not report that feature
 * (some tablets, Chromebooks, TVs) and flags it in the release quick checks.
 *
 * Declaring the feature explicitly with `required="false"` overrides the
 * implied one. The activity still locks to portrait; only the store filter
 * changes.
 */
module.exports = function withPortraitNotRequired(config) {
  return withAndroidManifest(config, (cfg) => {
    const manifest = cfg.modResults.manifest;
    const features = (manifest["uses-feature"] ??= []);
    const existing = features.find((f) => f.$["android:name"] === FEATURE);

    if (existing) {
      existing.$["android:required"] = "false";
    } else {
      features.push({ $: { "android:name": FEATURE, "android:required": "false" } });
    }
    return cfg;
  });
};
