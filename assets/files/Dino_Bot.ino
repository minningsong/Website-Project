#include <Servo.h>   
Servo myServo;

const int servoPin = 9;
const int lightSensorPin = A0;

const int PRESS_ANGLE = 60;
const int REST_ANGLE = 0;
const int THRESHOLD = 200;
const unsigned long PRESS_MS = 120;     // how long to hold the press
const unsigned long COOLDOWN_MS = 150;  // min gap before the next jump

unsigned long pressStart = 0;
unsigned long lastRelease = 0;
bool pressing = false;

void setup() {
  myServo.attach(servoPin);
  myServo.write(REST_ANGLE);
}

void loop() {
  unsigned long now = millis();
  int lightValue = analogRead(lightSensorPin);

  if (!pressing) {
    if (lightValue > THRESHOLD && now - lastRelease > COOLDOWN_MS) {
      myServo.write(PRESS_ANGLE);
      pressStart = now;
      pressing = true;
    }
  } else if (now - pressStart >= PRESS_MS) {
    myServo.write(REST_ANGLE);
    pressing = false;
    lastRelease = now;
  }
}