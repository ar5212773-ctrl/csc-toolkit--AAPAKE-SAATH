plugins {
    id("com.android.application")
}

android {
    namespace = "in.adarshenterprises.csctoolkit"
    compileSdk = 36

    defaultConfig {
        applicationId = "in.adarshenterprises.csctoolkit"
        minSdk = 24
        targetSdk = 36
        versionCode = 1
        versionName = "1.0.0"

        // The app now opens the live Cloudflare-hosted production website.
        manifestPlaceholders["hostName"] = "csc-toolkit--aapake-saath.ar5212773.workers.dev"
        manifestPlaceholders["defaultUrl"] = "https://csc-toolkit--aapake-saath.ar5212773.workers.dev/"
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
    implementation("com.google.androidbrowserhelper:androidbrowserhelper:2.7.4")
}
