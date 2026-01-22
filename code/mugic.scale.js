/**
 * Angle to Output Scaler with Calibration
 * 
 * Maps angle values to output range (default -1 to 1) with dynamic calibration.
 * 1. Send "start_calibrate" to begin (auto-resets to ±180°)
 * 2. Move through full gesture range
 * 3. Send "stop_calibrate" to lock in calibrated range
 */

inlets = 1;
outlets = 1;

setinletassist(0, "angle (int/float) or messages (start_calibrate, stop_calibrate)");
setoutletassist(0, "scaled output (default -1 to 1)");

var is_calibrating = 0;
var last_input = 0.0;

// Calibration tracking
var cal_min = 0.0;
var cal_max = 0.0;

// Input range (degrees)
var input_min = -180.0;
var input_max = 180.0;

// Output range (default -1 to 1)
var output_min = -1;
var output_max = 1;

function start_calibrate() {
    // Reset to default ±180° range
    input_min = -180.0;
    input_max = 180.0;
    
    // Start calibration tracking
    is_calibrating = 1;
    cal_min = last_input;
    cal_max = last_input;
}

function stop_calibrate() {
    is_calibrating = 0;
}

function expand_calibration_range(angle) {
    // Expand calibration bounds and apply immediately to mapping
    if (angle < cal_min) cal_min = angle;
    if (angle > cal_max) cal_max = angle;
    // Update mapping in real-time during calibration
    input_min = cal_min;
    input_max = cal_max;
}

function scale_to_output(angle) {
    var range = input_max - input_min;
    
    if (range == 0) {
        return (output_min + output_max) / 2;
    }
    
    var normalized = (angle - input_min) / range;
    
    // Clamp to output bounds
    if (normalized < 0.0) normalized = 0.0;
    if (normalized > 1.0) normalized = 1.0;
    
    return output_min + (output_max - output_min) * normalized;
}

function msg_int(angle) {
    last_input = angle;
    
    if (is_calibrating) {
        expand_calibration_range(angle);
    }
    
    outlet(0, scale_to_output(angle));
}

msg_float = msg_int;

function outputrange(min, max) {
    if (arguments.length >= 2) {
        output_min = min;
        output_max = max;
    }
}

function inputrange(min, max) {
    if (arguments.length >= 2) {
        input_min = min;
        input_max = max;
    }
}
