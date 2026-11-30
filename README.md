# Cold-Chain
## Problem Statement:
Biologic drugs (insulin, monoclonal antibodies, biosimilars) must be kept at roughly 2-8°C from factory to patient. In Odisha, summer temperatures go above 42°C, so a delivery truck, a pharmacy fridge, or a power cut can easily push the medicine out of range.

Right now, a failure is usually found only by a periodic inspection, long after the damage. The patient at the end of the chain injects the drug with no way to know if it was spoiled. A spoiled biologic can simply stop working, or in some cases cause harm.

## Solution:
Putting a data logging ESP32 system and DHT22 temperature and humidity sensor within the container. This includes its own WIFI and website so there is no need for a mobile application.
The driver can choose the shipping type(refrigerated or ice pack) together with the medication(from database or bespoke selection). Backend systems analyze real time temperature data and weather along the delivery route to establish the probability of temperature excursions, identify suitable times for ice pack changes and suggest remedial steps.
