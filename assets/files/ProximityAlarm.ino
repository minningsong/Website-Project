#include <LiquidCrystal.h>

// LCD pins: RS, E, D4, D5, D6, D7
LiquidCrystal lcd(12, 11, 5, 4, 3, 2);

#define TRIGGER_PIN 8  // Pin to trigger the ultrasonic pulse
#define ECHO_PIN 7     // Pin to receive the echo
#define BUZZER_PIN 9   // Pin for the buzzer

// Timing variables to control the beeping frequency based on distance
unsigned long intervals = 1000;    // Default interval for beeping
unsigned long previousMillis = 0;  // Store last time the buzzer beeped

// Distance measurement variable
long distance = 0;

void setup() {
  pinMode(TRIGGER_PIN, OUTPUT);  // Set the trigger pin as output
  pinMode(ECHO_PIN, INPUT);      // Set the echo pin as input
  pinMode(BUZZER_PIN, OUTPUT);   // Set the buzzer pin as output
  lcd.begin(16, 2);              // Initialize the 16x2 LCD
  Serial.begin(9600);            // Start serial communication at 9600 baud rate
}

void loop() {
  distance = measureDistance();  // Measure distance

  // Adjust intervals based on distance
  adjustBeepingInterval();

  unsigned long currentMillis = millis();  // Get current time
  // Check if it's time to beep
  if (currentMillis - previousMillis >= intervals) {
    Serial.println("Beeping!");
    beep();
    previousMillis = currentMillis;  // Update previousMillis directly here
  }

  updateLCD();  // Update the LCD display
  delay(100);   // Short delay to stabilize readings
}

// Function to adjust intervals based on distance
void adjustBeepingInterval() {
  if (distance <= 10) {
    intervals = 100;
  } else if (distance <= 20) {
    intervals = 500;
  } else if (distance <= 50) {
    intervals = 1000;
  } else {
    intervals = 2000;
  }
}

// Function to make buzzer beep
void beep() {
  digitalWrite(BUZZER_PIN, HIGH);  // Turn buzzer ON
  delay(100);                      // Beep duration: 100 milliseconds
  digitalWrite(BUZZER_PIN, LOW);   // Turn buzzer OFF
}

// Function to measure distance using the ultrasonic sensor
long measureDistance() {
  digitalWrite(TRIGGER_PIN, LOW);  // Ensure trigger pin is low
  delayMicroseconds(2);
  digitalWrite(TRIGGER_PIN, HIGH);  // Send a high pulse
  delayMicroseconds(10);            // Pulse duration
  digitalWrite(TRIGGER_PIN, LOW);   // End the pulse

  long duration = pulseIn(ECHO_PIN, HIGH);  // Measure the duration of high level on Echo pin
  long distance = duration * 0.034 / 2;     // Calculate the distance in cm
  return distance;
}

// Function to update the LCD display with distance
void updateLCD() {
  static float lastDistance = -1;  // Store last distance displayed
  if (distance != lastDistance) {
    lcd.clear();          // Clear LCD display
    lcd.setCursor(0, 0);  // Set cursor at beginning
    lcd.print("Dis: ");
    lcd.print(distance);
    lcd.print(" cm");
    lastDistance = distance;  // Update last displayed distance
  }
}