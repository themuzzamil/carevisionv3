# **App Name**: CareVision AI Assistant

## Core Features:

- Health Record Analysis: Analyze patient EHR and medical history to identify potential health risks.
- Disease Risk Prediction: Predict potential disease risks based on identified patterns using a risk scoring system.
- AI-Assisted Diagnosis: Provide diagnosis suggestions based on patient symptoms, medical history, and analyzed data. The suggestions are generated with the assistance of a reasoning tool to ensure appropriateness.
- Data Storage: Store patient data securely, as well as analysis results and predicted conditions in Firestore, linking data to the corresponding patient profiles.
- Real-Time Notifications: Trigger real-time notifications via Firebase Cloud Messaging (FCM) when a high-risk condition is detected. Provide clear patient ID, risk score, predicted condition, and recommended next steps to include in notifications.
- Dashboard UI: Present a dashboard interface for visualizing patient data, risk scores, predicted conditions, and recommended next steps in an organized manner. Use an interface that can directly show the returned data.

## Style Guidelines:

- Primary color: Deep blue (#3F51B5) to convey trust and stability, crucial for a healthcare platform.
- Background color: Light gray (#F5F5F5) to ensure a clean, professional, and calm interface.
- Accent color: Teal (#009688) to highlight important actions and information, offering a contrast while maintaining a professional look.
- Body and headline font: 'PT Sans' (sans-serif) for a modern yet warm, readable style that is easy on the eyes for extended reading.
- Use clear, easily recognizable icons representing different health conditions and data types to aid in quick comprehension.
- Maintain a clean and organized layout with ample white space to reduce clutter and cognitive load, ensuring that critical information is easily accessible.
- Incorporate subtle animations to provide feedback on user interactions and data updates without distracting from the core functionality of the platform.