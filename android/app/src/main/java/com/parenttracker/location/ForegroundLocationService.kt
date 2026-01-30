    package com.parenttracker.location

    import android.app.*
    import android.content.Intent
    import android.os.*
    import androidx.core.app.NotificationCompat
    import com.google.android.gms.location.*
    import okhttp3.*
    import org.json.JSONObject
    import okhttp3.MediaType.Companion.toMediaType
    import java.io.IOException
    class ForegroundLocationService : Service() {

        private lateinit var fusedClient: FusedLocationProviderClient
        private lateinit var locationCallback: LocationCallback

        override fun onCreate() {
            super.onCreate()

            fusedClient = LocationServices.getFusedLocationProviderClient(this)

            startForeground(
                101,
                createNotification("Sharing live location")
            )

            startLocationUpdates()
        }

        override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
            return START_STICKY // 🔥 auto-restart if killed
        }

        private fun startLocationUpdates() {
            val request = LocationRequest.Builder(
                Priority.PRIORITY_HIGH_ACCURACY,
                8000L // 8 sec (same as JS)
            ).build()

            locationCallback = object : LocationCallback() {
                override fun onLocationResult(result: LocationResult) {
                    val loc = result.lastLocation ?: return
                    sendLocationToBackend(loc)
                }
            }

            fusedClient.requestLocationUpdates(
                request,
                locationCallback,
                Looper.getMainLooper()
            )
        }
        private fun getToken(): String? {
        val prefs = getSharedPreferences("APP_PREFS", MODE_PRIVATE)
        return prefs.getString("AUTH_TOKEN", null)
    }


        private fun sendLocationToBackend(location: android.location.Location) {
            val json = JSONObject().apply {
                put("lat", location.latitude)
                put("lng", location.longitude)
                put("speed", location.speed)
                put("heading", location.bearing)
                put("accuracy", location.accuracy)
                put("batteryLevel", getBatteryLevel())
            }

            val body = RequestBody.create(
                "application/json".toMediaType(),
                json.toString()
            )

    val token = getToken()
            val req = Request.Builder()
                .url("https://10.175.222.12/child/update-live")
                .post(body)
                .addHeader("Authorization", "Bearer ${token ?: ""}")
                .build()

        OkHttpClient().newCall(req).enqueue(object : Callback {
        override fun onFailure(call: Call, e: IOException) {
            e.printStackTrace()
        }



        override fun onResponse(call: Call, response: Response) {
            response.close()
        }
    })




        }

        private fun getBatteryLevel(): Int {
            val bm = getSystemService(BATTERY_SERVICE) as BatteryManager
            return bm.getIntProperty(BatteryManager.BATTERY_PROPERTY_CAPACITY)
        }

        private fun createNotification(text: String): Notification {
            val channelId = "location_channel"

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                val channel = NotificationChannel(
                    channelId,
                    "Location Tracking",
                    NotificationManager.IMPORTANCE_LOW
                )
                getSystemService(NotificationManager::class.java)
                    .createNotificationChannel(channel)
            }

            return NotificationCompat.Builder(this, channelId)
                .setContentTitle("FastResponse")
                .setContentText(text)
                .setSmallIcon(android.R.drawable.ic_menu_mylocation)
                .setOngoing(true)
                .build()
        }

        override fun onDestroy() {
            fusedClient.removeLocationUpdates(locationCallback)
            super.onDestroy()
        }

        override fun onBind(intent: Intent?) = null
    }
