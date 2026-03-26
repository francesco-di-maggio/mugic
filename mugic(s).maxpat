{
    "patcher": {
        "fileversion": 1,
        "appversion": {
            "major": 9,
            "minor": 1,
            "revision": 2,
            "architecture": "x64",
            "modernui": 1
        },
        "classnamespace": "box",
        "rect": [ 59.0, 110.0, 606.0, 263.0 ],
        "boxes": [
            {
                "box": {
                    "args": [ 2 ],
                    "bgmode": 0,
                    "border": 0,
                    "clickthrough": 0,
                    "enablehscroll": 0,
                    "enablevscroll": 0,
                    "id": "obj-7",
                    "lockeddragscroll": 0,
                    "lockedsize": 0,
                    "maxclass": "bpatcher",
                    "name": "mugic.maxpat",
                    "numinlets": 0,
                    "numoutlets": 0,
                    "offset": [ 0.0, 0.0 ],
                    "patching_rect": [ 306.0, 8.0, 292.0, 247.0 ],
                    "varname": "mugic[2]",
                    "viewvisibility": 1
                }
            },
            {
                "box": {
                    "args": [ 1 ],
                    "bgmode": 0,
                    "border": 0,
                    "clickthrough": 0,
                    "enablehscroll": 0,
                    "enablevscroll": 0,
                    "id": "obj-6",
                    "lockeddragscroll": 0,
                    "lockedsize": 0,
                    "maxclass": "bpatcher",
                    "name": "mugic.maxpat",
                    "numinlets": 0,
                    "numoutlets": 0,
                    "offset": [ 0.0, 0.0 ],
                    "patching_rect": [ 6.0, 8.0, 292.0, 247.0 ],
                    "varname": "mugic[1]",
                    "viewvisibility": 1
                }
            }
        ],
        "lines": [],
        "parameters": {
            "obj-6::obj-20::obj-196": [ "energy_damping_release[1]", "number", 0 ],
            "obj-6::obj-20::obj-200": [ "energy_mode[12]", "live.menu", 0 ],
            "obj-6::obj-20::obj-220": [ "energy_exp[6]", "number", 0 ],
            "obj-6::obj-20::obj-221": [ "energy_low[5]", "number", 0 ],
            "obj-6::obj-20::obj-234": [ "energy_high[6]", "number", 0 ],
            "obj-6::obj-20::obj-7": [ "energy_damping_onset[1]", "number", 0 ],
            "obj-6::obj-3::obj-139": [ "energy_damping[4]", "number", 0 ],
            "obj-6::obj-3::obj-167": [ "noise_floor[6]", "noise_floor", 0 ],
            "obj-6::obj-3::obj-177": [ "energy_mode[11]", "live.menu", 0 ],
            "obj-6::obj-3::obj-181": [ "energy_exp[5]", "number", 0 ],
            "obj-6::obj-3::obj-182": [ "energy_low[4]", "number", 0 ],
            "obj-6::obj-3::obj-183": [ "energy_high[5]", "number", 0 ],
            "obj-6::obj-3::obj-188": [ "jolt_threshold[6]", "number", 0 ],
            "obj-6::obj-3::obj-191": [ "jolt_sensitivity[6]", "number", 0 ],
            "obj-6::obj-67": [ "live.numbox[6]", "live.numbox[5]", 0 ],
            "obj-7::obj-20::obj-196": [ "energy_damping_release", "number", 0 ],
            "obj-7::obj-20::obj-200": [ "energy_mode[6]", "live.menu", 0 ],
            "obj-7::obj-20::obj-220": [ "energy_exp[2]", "number", 0 ],
            "obj-7::obj-20::obj-221": [ "energy_low[2]", "number", 0 ],
            "obj-7::obj-20::obj-234": [ "energy_high[2]", "number", 0 ],
            "obj-7::obj-20::obj-7": [ "energy_damping_onset", "number", 0 ],
            "obj-7::obj-3::obj-139": [ "energy_damping[3]", "number", 0 ],
            "obj-7::obj-3::obj-167": [ "noise_floor[5]", "noise_floor", 0 ],
            "obj-7::obj-3::obj-177": [ "energy_mode[9]", "live.menu", 0 ],
            "obj-7::obj-3::obj-181": [ "energy_exp[3]", "number", 0 ],
            "obj-7::obj-3::obj-182": [ "energy_low[3]", "number", 0 ],
            "obj-7::obj-3::obj-183": [ "energy_high[3]", "number", 0 ],
            "obj-7::obj-3::obj-188": [ "jolt_threshold[5]", "number", 0 ],
            "obj-7::obj-3::obj-191": [ "jolt_sensitivity[5]", "number", 0 ],
            "obj-7::obj-67": [ "live.numbox[5]", "live.numbox[5]", 0 ],
            "parameter_overrides": {
                "obj-6::obj-20::obj-196": {
                    "parameter_longname": "energy_damping_release[1]"
                },
                "obj-6::obj-20::obj-200": {
                    "parameter_longname": "energy_mode[12]"
                },
                "obj-6::obj-20::obj-220": {
                    "parameter_longname": "energy_exp[6]"
                },
                "obj-6::obj-20::obj-221": {
                    "parameter_longname": "energy_low[5]"
                },
                "obj-6::obj-20::obj-234": {
                    "parameter_longname": "energy_high[6]"
                },
                "obj-6::obj-20::obj-7": {
                    "parameter_longname": "energy_damping_onset[1]"
                },
                "obj-6::obj-3::obj-139": {
                    "parameter_longname": "energy_damping[4]"
                },
                "obj-6::obj-3::obj-167": {
                    "parameter_longname": "noise_floor[6]"
                },
                "obj-6::obj-3::obj-177": {
                    "parameter_longname": "energy_mode[11]"
                },
                "obj-6::obj-3::obj-181": {
                    "parameter_longname": "energy_exp[5]"
                },
                "obj-6::obj-3::obj-182": {
                    "parameter_longname": "energy_low[4]"
                },
                "obj-6::obj-3::obj-183": {
                    "parameter_longname": "energy_high[5]"
                },
                "obj-6::obj-3::obj-188": {
                    "parameter_longname": "jolt_threshold[6]"
                },
                "obj-6::obj-3::obj-191": {
                    "parameter_longname": "jolt_sensitivity[6]"
                },
                "obj-7::obj-20::obj-200": {
                    "parameter_longname": "energy_mode[6]"
                },
                "obj-7::obj-3::obj-167": {
                    "parameter_longname": "noise_floor[5]"
                },
                "obj-7::obj-3::obj-177": {
                    "parameter_longname": "energy_mode[9]"
                },
                "obj-7::obj-3::obj-188": {
                    "parameter_longname": "jolt_threshold[5]"
                },
                "obj-7::obj-3::obj-191": {
                    "parameter_longname": "jolt_sensitivity[5]"
                }
            },
            "inherited_shortname": 1
        },
        "autosave": 0
    }
}