import mediapipe as mp
import cv2
import sys
import json

mp_pose = mp.solutions.pose

image_path = sys.argv[1]  # get from Node.js

image = cv2.imread(image_path)

with mp_pose.Pose(static_image_mode=True) as pose:
    results = pose.process(cv2.cvtColor(image, cv2.COLOR_BGR2RGB))

keypoints = []

if results.pose_landmarks:
    for lm in results.pose_landmarks.landmark:
        keypoints.append({
            "x": lm.x,
            "y": lm.y,
            "z": lm.z,
            "visibility": lm.visibility
        })

print(json.dumps(keypoints))
