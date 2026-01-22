# MUGIC

<!-- ![mugic logo](media/mugic-logo.png) -->

Motion-based music control system for Max/MSP using [MUGIC®](https://mugic-motion.gitbook.io/mugic-r-documentation) sensor data.

## Overview

Transform physical gestures into control signals for real-time interaction.

## Features

- **Quaternion to Euler conversion** with configurable multi-rotation tracking
- **Real-time calibration** for dynamic range mapping
- **Sensor data normalization** for accelerometer, gyroscope, magnetometer, and quaternion inputs

## Files

### JavaScript

- `mugic.euler.js` - Quaternion to Euler angle converter with unwrapping/wrapping
- `mugic.scale.js` - Calibratable range mapper with real-time scaling
- `mugic.accel.js` - Accelerometer data normalization
- `mugic.gyro.js` - Gyroscope data normalization  
- `mugic.mag.js` - Magnetometer data normalization
- `mugic.quat.js` - Quaternion data normalization

### Patchers

- `mugic.maxpat` - Main patch

## Usage

1. Open `mugic.maxpat` in Max/MSP
2. Connect your MUGIC® sensor
3. Use calibration workflow:
   - Set calibration range
   - Output automatically scales to -1 to 1 range (configurable)

## Configuration

**Rotation tracking** (`mugic.euler.js`):
- `180` - Wraps after half rotation (±180°)
- `360` - Wraps after one full rotation (±360°)  

**Output scaling** (`mugic.scale.js`):
- Default: -1 to 1
- Use `outputrange(min, max)` for custom ranges (e.g., 0-127 for MIDI)

## License

MIT License - See [LICENSE](LICENSE) for details.
