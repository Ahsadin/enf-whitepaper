# ENF - Embedded Neural Firmware (v1.0)

A sealed, offline "Neural BIOS" for batteryless devices.

## Key points
- No cloud, no OTA, no telemetry
- Sealed image + PUF identity (keys derived, not stored)
- Fixed memory and deterministic timing (WCET)
- Energy thresholds with fail-closed brown-out (`V_on` / `V_safe` / `V_cut`)

**Whitepaper PDF:** [ENF-Whitepaper-v1.0-2025-10-09.pdf](ENF-Whitepaper-v1.0-2025-10-09.pdf)

## What is ENF
ENF is a strict pattern for tiny neural firmware: the model is burned into memory and never changes; there is no network stack; timing and memory are fixed and testable; each device proves identity via a silicon PUF; execution only runs when harvested voltage is safe.

## Files
- `ENF-Whitepaper-v1.0-2025-10-09.pdf`
- `conformance/` (optional): `manifest.yml`, `boot_measurement.json`, `wcet.csv`, `energy_thresholds.txt`

## How to cite
Khan, D. Z. (2025). *Embedded Neural Firmware (ENF): A Deterministic, Offline "Neural BIOS" for Batteryless Devices* (v1.0). GitHub. 

## License
Paper: CC BY 4.0.

## Contact
galaxyideator@gmail.com • Neumark, Germany
