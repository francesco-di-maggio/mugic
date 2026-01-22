/**
 * Fixed Frame Gyroscope Transformer
 * 
 * Transforms gyroscope data from sensor's rotating reference frame to a fixed reference frame.
 * Uses quaternion-based rotation to maintain orientation-independent gyro measurements.
 * 
 * Expected input: List of 22+ values from BNO055 sensor
 *   - Indices 6-8: Gyroscope (gx, gy, gz) in rad/s
 *   - Indices 12-15: Quaternion (w, x, y, z)
 * 
 * Output: Gyroscope values [gx, gy, gz] in fixed frame
 * 
 * Bang message sets current orientation as reference frame (same as fixed_quat_v2.js)
 */

inlets = 1;
outlets = 2;
setinletassist(0, "sensor data (list of 22+ values)");
setoutletassist(0, "gyroscope in fixed frame (list: gx, gy, gz)");
setoutletassist(1, "status messages");

// Current quaternion from sensor
var qw = 1.0, qx = 0.0, qy = 0.0, qz = 0.0;

// Reference quaternion (conjugate stored for transformation)
var qw0 = 1.0, qx0 = 0.0, qy0 = 0.0, qz0 = 0.0;

function loadbang() {
    // Initialize to identity quaternion (no rotation)
    qw = 1.0; qx = 0.0; qy = 0.0; qz = 0.0;
    qw0 = 1.0; qx0 = 0.0; qy0 = 0.0; qz0 = 0.0;
}

function bang() {
    // Set current orientation as new reference frame
    // Store the conjugate (inverse) of current quaternion
    
    var norm_sq = qw * qw + qx * qx + qy * qy + qz * qz;
    
    // Conjugate: negate imaginary components and normalize
    qw0 = qw / norm_sq;
    qx0 = -qx / norm_sq;
    qy0 = -qy / norm_sq;
    qz0 = -qz / norm_sq;
    
    outlet(1, 'reference frame reset');
}

function list() {
    if (arguments.length < 22) return;

    // Extract gyroscope data (indices 6-8)
    var gx = arguments[6];
    var gy = arguments[7];
    var gz = arguments[8];

    // Extract quaternion from BNO055 sensor data (indices 12-15)
    qw = arguments[12];
    qx = arguments[13];
    qy = arguments[14];
    qz = arguments[15];

    // Normalize incoming quaternion to unit length
    var norm_sq = qw * qw + qx * qx + qy * qy + qz * qz;
    qw /= norm_sq;
    qx /= norm_sq;
    qy /= norm_sq;
    qz /= norm_sq;

    // Transform to reference frame: q_rel = q0_conjugate * q_current
    var qw1 = qw0 * qw - qx0 * qx - qy0 * qy - qz0 * qz;
    var qx1 = qw0 * qx + qx0 * qw + qy0 * qz - qz0 * qy;
    var qy1 = qw0 * qy - qx0 * qz + qy0 * qw + qz0 * qx;
    var qz1 = qw0 * qz + qx0 * qy - qy0 * qx + qz0 * qw;

    // Normalize result
    norm_sq = qw1 * qw1 + qx1 * qx1 + qy1 * qy1 + qz1 * qz1;
    qw1 /= norm_sq;
    qx1 /= norm_sq;
    qy1 /= norm_sq;
    qz1 /= norm_sq;

    // Apply quaternion rotation to gyroscope vector
    // Rotation matrix derived from quaternion [w, x, y, z]
    var gax = (1.0 - 2.0*qy1*qy1 - 2.0*qz1*qz1) * gx + 
              2.0*(qx1*qy1 - qw1*qz1) * gy + 
              2.0*(qx1*qz1 + qw1*qy1) * gz;
              
    var gay = 2.0*(qx1*qy1 + qw1*qz1) * gx + 
              (1.0 - 2.0*qx1*qx1 - 2.0*qz1*qz1) * gy + 
              2.0*(qy1*qz1 - qw1*qx1) * gz;
              
    var gaz = 2.0*(qx1*qz1 - qw1*qy1) * gx + 
              2.0*(qy1*qz1 + qw1*qx1) * gy + 
              (1.0 - 2.0*qx1*qx1 - 2.0*qy1*qy1) * gz;

    outlet(0, [gax, gay, gaz]);
}
