/**
 * Quaternion to Euler Angle Converter
 * 
 * Input: Quaternion [w, x, y, z]
 * Output: [yaw, pitch, roll] in degrees
 * 
 * Yaw/Roll: 
 *   - Unwrapped to prevent ±180° jumps during rotation
 *   - Wrapped at ±default_range to keep values bounded
 *   - Note: At 180° range, unwrapping is redundant but ready for 360°+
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

function list() {
    if (arguments.length < 4) return;

    var qw = arguments[0], sqw = qw * qw;
    var qx = arguments[1], sqx = qx * qx;
    var qy = arguments[2], sqy = qy * qy;
    var qz = arguments[3], sqz = qz * qz;

    // Quaternion to Euler conversion
    var e1 = Math.atan2(2.0 * (qx*qy + qz*qw), sqx - sqy - sqz + sqw);
    var e2 = Math.asin(-2.0 * (qx*qz - qy*qw) / (sqx + sqy + sqz + sqw));
    var e3 = Math.atan2(2.0 * (qy*qz + qx*qw), -sqx - sqy + sqz + sqw);

    // Unwrap yaw and roll for continuous tracking
    // Detects ±180° boundary jumps from atan2 and maintains continuity
    if (Math.abs(e1 - prev_e1) > PI) {
        e1 -= Math.round((e1 - prev_e1) / TWO_PI) * TWO_PI;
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
    
    // Wrap at ±default_range to keep values bounded
    var range = 2 * default_range;
    e1_deg = ((e1_deg + default_range) % range + range) % range - default_range;
    e3_deg = ((e3_deg + default_range) % range + range) % range - default_range;
    
    outlet(0, [e1_deg, e2_deg, e3_deg]);
}
