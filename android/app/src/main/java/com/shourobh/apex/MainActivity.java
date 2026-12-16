package com.shourobh.apex;

import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        // Apex's own plugin: downloads a new version from GitHub Releases and opens
        // Android's installer. Must be registered before super.onCreate.
        registerPlugin(ApkUpdaterPlugin.class);
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
    }
}
