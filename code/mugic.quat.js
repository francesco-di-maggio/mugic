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
    // Guard against invalid zero-length quaternions to avoid NaNs
    if (norm_sq === 0) return;
    // Normalize using sqrt(norm_sq) to get true unit length
    var inv_norm = 1.0 / Math.sqrt(norm_sq);

    // Conjugate: negate imaginary components and normalize
    qw0 = qw * inv_norm;
    qx0 = -qx * inv_norm;
    qy0 = -qy * inv_norm;
    qz0 = -qz * inv_norm;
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
    // Guard against invalid zero-length quaternions to avoid NaNs
    if (norm_sq === 0) return;
    // Normalize using sqrt(norm_sq) to get true unit length
    var inv_norm = 1.0 / Math.sqrt(norm_sq);
    qw *= inv_norm;
    qx *= inv_norm;
    qy *= inv_norm;
    qz *= inv_norm;

    // Transform to reference frame: q_out = q0_conjugate * q_current
    // Using quaternion multiplication formula
    var qw1 = qw0 * qw - qx0 * qx - qy0 * qy - qz0 * qz;
    var qx1 = qw0 * qx + qx0 * qw + qy0 * qz - qz0 * qy;
    var qy1 = qw0 * qy - qx0 * qz + qy0 * qw + qz0 * qx;
    var qz1 = qw0 * qz + qx0 * qy - qy0 * qx + qz0 * qw;

    // Normalize result to maintain unit quaternion constraint
    norm_sq = qw1 * qw1 + qx1 * qx1 + qy1 * qy1 + qz1 * qz1;
    // Guard against invalid zero-length quaternions to avoid NaNs
    if (norm_sq === 0) return;
    // Normalize using sqrt(norm_sq) to keep unit quaternion constraint
    inv_norm = 1.0 / Math.sqrt(norm_sq);
    qw1 *= inv_norm;
    qx1 *= inv_norm;
    qy1 *= inv_norm;
    qz1 *= inv_norm;

    outlet(0, [qw1, qx1, qy1, qz1]);
}
