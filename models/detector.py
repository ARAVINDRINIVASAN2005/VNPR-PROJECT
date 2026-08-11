"""
=========================================================
    detector.py
    YOLOv8 Number Plate Detector
=========================================================
"""

import os
import cv2
from ultralytics import YOLO


class NumberPlateDetector:

    def __init__(self):

        # Load YOLOv8 model
        self.model = YOLO("weights/best.pt")


    def detect_plate(self, image_path):
        """
        Detect number plate from image.

        Parameters:
            image_path (str)

        Returns:
            image
            crop_filename
        """

        image = cv2.imread(image_path)

        if image is None:
            return None, None, None

        results = self.model(image)

        crop_folder = "static/crops"

        os.makedirs(crop_folder, exist_ok=True)

        crop_filename = None

        # Loop through detections
        for result in results:

            boxes = result.boxes

            if boxes is None:
                continue

            for box in boxes:

                x1, y1, x2, y2 = map(int, box.xyxy[0])

                # Draw green rectangle
                cv2.rectangle(
                    image,
                    (x1, y1),
                    (x2, y2),
                    (0, 255, 0),
                    2
                )

                # Crop number plate
                cropped_plate = image[y1:y2, x1:x2]

                # Create crop filename
                crop_filename = (
                    os.path.splitext(
                        os.path.basename(image_path)
                    )[0]
                    + "_plate.jpg"
                )

                crop_path = os.path.join(
                    crop_folder,
                    crop_filename
                )

                # Save cropped image
                cv2.imwrite(
                    crop_path,
                    cropped_plate
                )

                # Return first detected plate
                return image,cropped_plate, crop_filename

        # No plate detected
        return image, None, None