"""
===========================================
OCR Module
Reads Number Plate using EasyOCR
===========================================
"""

import easyocr


class NumberPlateOCR:

    def __init__(self):

        # English characters
        self.reader = easyocr.Reader(['en'], gpu=False)

    def read_plate(self, plate_image):

        """
        Read text from cropped plate image
        """

        if plate_image is None:
            return ""

        result = self.reader.readtext(plate_image)

        if len(result) == 0:
            return ""

        plate_number = ""

        for detection in result:

            plate_number += detection[1]

        return plate_number.replace(" ", "").upper()