package com.parenttracker.location
import android.content.Intent
import com.facebook.react.bridge.*

class ForegroundLocationModule(
    private val reactContext: ReactApplicationContext
) : ReactContextBaseJavaModule(reactContext) {

    override fun getName() = "ForegroundLocation"

 private fun saveToken(token: String) {
        val prefs = reactContext.getSharedPreferences("APP_PREFS", 0)
        prefs.edit().putString("AUTH_TOKEN", token).apply()
          println("🔑 TOKEN SAVED IN NATIVE: $token")
    }


    @ReactMethod
  fun start(token: String) {
     println("🚀 Foreground Service START called")
                saveToken(token) // ✅ save token in native storage
        val intent = Intent(reactContext, ForegroundLocationService::class.java)
        reactContext.startForegroundService(intent)
    }

    @ReactMethod
    fun stop() {
         println("🛑 Foreground Service STOP called")
        val intent = Intent(reactContext, ForegroundLocationService::class.java)
        reactContext.stopService(intent)
    }
}
