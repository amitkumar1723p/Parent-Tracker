package com.parenttracker.location

import com.facebook.react.ReactPackage
import com.facebook.react.bridge.NativeModule
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.uimanager.ViewManager

class ForegroundLocationPackage : ReactPackage {

    override fun createNativeModules(reactContext: ReactApplicationContext): List<NativeModule> {
        return listOf(ForegroundLocationModule(reactContext))
    }

    override fun createViewManagers(reactContext: ReactApplicationContext): List<ViewManager<*, *>> {
        return emptyList()
    }
}





// class ForegroundLocationPackage : ReactPackage {
//     override fun createNativeModules(rc: ReactApplicationContext) =
//         listOf(ForegroundLocationModule(rc))

//     override fun createViewManagers(rc: ReactApplicationContext) = emptyList<ViewManager<*, *>>()
// }



