# How the oven keeps its heat
Goal: You understand why the oven switches on and off by itself and still stays about equally hot.
You learn: how a thermostat measures, compares and adjusts.

## Measuring
Inside the oven is a temperature sensor: a small part that reacts differently when it gets warmer. The controller reads that sensor a few times per second and so knows how hot it is inside. Without that measurement the oven would heat blindly and get far too hot.
### With technical words
The sensor is an NTC resistor (a brake that brakes less as it gets warmer). The controller measures the voltage across that resistor and converts it to degrees.

## Comparing
With the dial you set how hot the oven should get, for example 220 degrees. The thermostat keeps comparing the measured temperature with that setting. If it is colder than the setting, heat is needed. If it is warmer, the heating has to go off.
### With technical words
The setting on the dial is called the setpoint. The difference between setpoint and measurement is the error; the controller decides on that.

## Adjusting
The thermostat switches the heating on when it is too cold and off when it is too hot. Then it measures again. Measuring, comparing and adjusting, over and over: that is called a control loop. Because of this the temperature swings a few degrees around the setting, but never drifts far away.
### With technical words
So it does not click on and off every second, the thermostat uses a small margin (hysteresis): only on below 217 degrees, only off above 223 degrees.

## Task
Look at the heating light of an oven that is switched on. Count how often it goes on and off in five minutes, and write down what the thermometer shows.

## Question: The oven is set to 220 degrees and the sensor measures 225 degrees. What does the thermostat do?
- It turns the heating up
- [x] It switches the heating off
- It turns the dial down
- It just leaves the heating on
Why: It is warmer than the setting, so no heat is needed. The heating stays off until it drops below the setting again.

## Order: Put the steps of the control loop in the right order.
1. The sensor measures the temperature
2. The thermostat compares it with the setting
3. The thermostat switches the heating on or off
Why: First measure, then compare, then adjust. After that it starts again.

## Key points
- A sensor measures how hot the oven is.
- The thermostat compares that measurement with the setting on the dial.
- Measuring, comparing and adjusting, over and over, keeps the oven at temperature.
