plugins {
    id("com.android.application")
}

android {
    namespace = "in.adarshenterprises.csctoolkit"
    compileSdk = 36

    defaultConfig {
        applicationId = "in.adarshenterprises.csctoolkit"
        minSdk = 24
        targetSdk = 35
        versionCode = 1
        versionName = "1.0.0"

    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    buildTypes {
        debug {
            applicationIdSuffix = ".debug"
            versionNameSuffix = "-debug"
        }
        release {
            isMinifyEnabled = false
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }
}

dependencies {
}
