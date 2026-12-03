package com.expensetracker.capture

import android.service.notification.NotificationListenerService
import android.service.notification.StatusBarNotification
import com.facebook.react.ReactApplication
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.ReactContext
import com.facebook.react.modules.core.DeviceEventManagerModule

class PaymentNotificationListenerService : NotificationListenerService() {

  companion object {
    private val allowedPackages = setOf(
      "com.google.android.apps.nbu.paisa.user",
      "net.one97.paytm",
      "com.phonepe.app",
      "com.dreamplug.androidapp",
    )
  }

  override fun onNotificationPosted(sbn: StatusBarNotification?) {
    if (sbn == null) {
      return
    }
    val packageName = sbn.packageName ?: return
    if (!allowedPackages.contains(packageName)) {
      return
    }
    val extras = sbn.notification?.extras ?: return
    val title = extras.getCharSequence("android.title")?.toString() ?: ""
    val text = extras.getCharSequence("android.text")?.toString() ?: ""
    val bigText = extras.getCharSequence("android.bigText")?.toString() ?: ""
    val merged = listOf(title, text, bigText).filter { it.isNotBlank() }.joinToString(" ")
    if (merged.isBlank()) {
      return
    }
    val app = applicationContext as? ReactApplication ?: return
    val reactContext: ReactContext? =
      app.reactNativeHost.reactInstanceManager.currentReactContext
    if (reactContext == null) {
      return
    }
    val payload = Arguments.createMap()
    payload.putString("text", merged)
    payload.putString("packageName", packageName)
    payload.putDouble("postedAt", sbn.postTime.toDouble())
    reactContext
      .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
      .emit("PaymentNotification", payload)
  }
}