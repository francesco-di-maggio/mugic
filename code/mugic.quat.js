/**
 * Fixed Frame Quaternion Transformer
 * 
 * Transforms IMU quaternion data from a moving reference frame to a fixed reference frame.
 * Allows resetting the "zero" orientation to the current sensor pose via bang message.
 * 
 * Expected input: List of 22+ values from BNO055 sensor (quaternion at indices 12-15)
 * Output: Quaternion [w, x, y, z] relative to the reference orientation
 */

inlets = 1;
outlets = 1;
setinletassist(0, "sensor data (list of 22+ values)");
setoutletassist(0, "quaternion relative to reference frame (list)");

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
    // Store the conjugate (inverse) of current quaternion for efficient transformation
    
    var norm_sq = qw * qw + qx * qx + qy * qy + qz * qz;
    
    // Conjugate: negate imaginary components and normalize
    qw0 = qw / norm_sq;
    qx0 = -qx / norm_sq;
    qy0 = -qy / norm_sq;
    qz0 = -qz / norm_sq;
}

function list() {
    if (arguments.length < 22) return;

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

    // Transform to reference frame: q_out = q0_conjugate * q_current
    // Using quaternion multiplication formula
    var qw1 = qw0 * qw - qx0 * qx - qy0 * qy - qz0 * qz;
    var qx1 = qw0 * qx + qx0 * qw + qy0 * qz - qz0 * qy;
    var qy1 = qw0 * qy - qx0 * qz + qy0 * qw + qz0 * qx;
    var qz1 = qw0 * qz + qx0 * qy - qy0 * qx + qz0 * qw;

    // Normalize result to maintain unit quaternion constraint
    norm_sq = qw1 * qw1 + qx1 * qx1 + qy1 * qy1 + qz1 * qz1;
    qw1 /= norm_sq;
    qx1 /= norm_sq;
    qy1 /= norm_sq;
    qz1 /= norm_sq;

    outlet(0, [qw1, qx1, qy1, qz1]);
}
