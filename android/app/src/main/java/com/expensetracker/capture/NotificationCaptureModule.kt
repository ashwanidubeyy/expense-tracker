package com.expensetracker.capture

import android.content.ComponentName
import android.content.Intent
import android.provider.Settings
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class NotificationCaptureModule(
  private val reactContext: ReactApplicationContext,
) : ReactContextBaseJavaModule(reactContext) {

  override fun getName(): String = "NotificationCapture"

  @ReactMethod
  fun isNotificationAccessEnabled(promise: Promise) {
    val flat =
      Settings.Secure.getString(
        reactContext.contentResolver,
        "enabled_notification_listeners",
      )
    val component =
      ComponentName(reactContext, PaymentNotificationListenerService::class.java).flattenToString()
    val enabled = flat?.contains(component) == true
    promise.resolve(enabled)
  }

  @ReactMethod
  fun addListener(eventName: String) {}

  @ReactMethod
  fun removeListeners(count: Int) {}

  @ReactMethod
  fun openNotificationSettings() {
    val intent = Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS)
    intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
    reactContext.startActivity(intent)
  }
}