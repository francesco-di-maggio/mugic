/**
 * Quaternion to Euler Angle Converter
 * 
 * Input: Quaternion [w, x, y, z]
 * Output: [yaw, pitch, roll] in degrees
 * 
 * Modes:
 *   - enable_wrapping: true = bounded output, false = unbounded (can exceed ±range)
 *   - enable_foldback: true = triangle wave fold at boundaries, false = wrap
 * 
 * Yaw/Roll: 
 *   - Unwrapped to prevent ±180° jumps during rotation
 *   - Wrapped/folded at ±default_range (if enabled)
 * 
 * Pitch: 
 *   - Naturally limited ±90° by asin() output range
 */

inlets = 1;
outlets = 1;
setinletassist(0, "quaternion (list: w, x, y, z)");
setoutletassist(0, "euler angles in degrees (list: e1, e2, e3)");

var PI = Math.PI;
var TWO_PI = 2.0 * PI;
var RAD_TO_DEG = 180.0 / PI;

// Previous angles for unwrapping (radians)
var prev_e1 = 0.0;
var prev_e2 = 0.0;
var prev_e3 = 0.0;

// Wrap boundary for yaw and roll
// 180: Wraps after half rotation (±180°)
// 360: Wraps after one full rotation (±360°)
// 720: Wraps after two full rotations (±720°)
var default_range = 180;

// Mode toggles
var enable_wrapping = 1;  // 0 = unbounded output, 1 = wrap at ±default_range
var enable_foldback = 0;  // 1 = fold-back (overrides wrapping), 0 = use wrapping setting

// Setters for runtime control
function setrange(value) {
    if (arguments.length < 1) return;
    default_range = Math.abs(value);
}

function setwrapping(value) {
    if (arguments.length < 1) return;
    enable_wrapping = value ? 1 : 0;
}

function setfoldback(value) {
    if (arguments.length < 1) return;
    enable_foldback = value ? 1 : 0;
}

function bang() {
    // Wrap previous angles to ±π range for continuity
    while (prev_e1 > PI) prev_e1 -= TWO_PI;
    while (prev_e1 < -PI) prev_e1 += TWO_PI;
    while (prev_e2 > PI) prev_e2 -= TWO_PI;
    while (prev_e2 < -PI) prev_e2 += TWO_PI;
    while (prev_e3 > PI) prev_e3 -= TWO_PI;
    while (prev_e3 < -PI) prev_e3 += TWO_PI;
}

// Triangle wave fold-back function
function foldback(value, range) {
    // Reflect into [-range, +range] with a triangle wave
    if (range <= 0) return value;
    var period = 4 * range;
    var t = ((value + range) % period + period) % period;
    if (t > 2 * range) {
        t = period - t;
    }
    return t - range;
}

// Modulo wrap function
function wrap(value, range) {
    if (range <= 0) return value;
    var period = 2 * range;
    return ((value + range) % period + period) % period - range;
}

function list() {
    if (arguments.length < 4) return;

    var qw = arguments[0], sqw = qw * qw;
    var qx = arguments[1], sqx = qx * qx;
    var qy = arguments[2], sqy = qy * qy;
    var qz = arguments[3], sqz = qz * qz;

    // Quaternion to Euler conversion
    var e1 = Math.atan2(2.0 * (qx*qy + qz*qw), sqx - sqy - sqz + sqw);
    var denom = (sqx + sqy + sqz + sqw);
    if (denom === 0) return;
    var sinp = -2.0 * (qx*qz - qy*qw) / denom;
    if (sinp > 1.0) sinp = 1.0;
    else if (sinp < -1.0) sinp = -1.0;
    var e2 = Math.asin(sinp);
    var e3 = Math.atan2(2.0 * (qy*qz + qx*qw), -sqx - sqy + sqz + sqw);

    // Unwrap yaw and roll for continuous tracking
    // Detects ±180° boundary jumps from atan2 and maintains continuity
    if (Math.abs(e1 - prev_e1) > PI) {
        e1 -= Math.round((e1 - prev_e1) / TWO_PI) * TWO_PI;
    }
    if (Math.abs(e2 - prev_e2) > PI) {
        e2 -= Math.round((e2 - prev_e2) / TWO_PI) * TWO_PI;
    }
    if (Math.abs(e3 - prev_e3) > PI) {
        e3 -= Math.round((e3 - prev_e3) / TWO_PI) * TWO_PI;
    }

    prev_e1 = e1;
    prev_e2 = e2;
    prev_e3 = e3;

    var e1_deg = e1 * RAD_TO_DEG;
    var e2_deg = e2 * RAD_TO_DEG;
    var e3_deg = e3 * RAD_TO_DEG;
    
    // Apply fold-back or wrap based on mode
    if (enable_foldback) {
        // Triangle wave fold-back at boundaries (independent of wrapping)
        e1_deg = foldback(e1_deg, default_range);
        e3_deg = foldback(e3_deg, default_range);
    } else if (enable_wrapping) {
        // Modulo wrap
        e1_deg = wrap(e1_deg, default_range);
        e3_deg = wrap(e3_deg, default_range);
    }
    // If both disabled, values can exceed ±default_range
    
    outlet(0, [e1_deg, e2_deg, e3_deg]);
}
