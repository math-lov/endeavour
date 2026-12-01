"""Regression coverage for validating every question, independently of cards."""

import contextlib
import copy
import io
import unittest
from unittest.mock import patch

import learn_check


class QuestionValidationTests(unittest.TestCase):
    def run_check(self, mutate):
        original_load = learn_check._load

        def load(name, default=None):
            data = copy.deepcopy(original_load(name, default))
            mutate(name, data)
            return data

        output = io.StringIO()
        with patch.object(learn_check, "_load", side_effect=load):
            with contextlib.redirect_stdout(output):
                result = learn_check.main(["--quiet"])
        return result, output.getvalue()

    def test_missing_first_solution_is_detected_even_without_cards(self):
        def mutate(name, data):
            if name == "solutions.json":
                data["solutions"].pop("eph-en01-m1")
            elif name == "concepts.json":
                data["cards"] = []

        result, output = self.run_check(mutate)
        self.assertEqual(result, 1)
        self.assertIn("[S3] eph-en01-m1", output)

    def test_invalid_option_before_last_question_is_detected(self):
        def mutate(name, data):
            if name == "solutions.json":
                data["solutions"]["eph-en01-m1"]["answer"] = "Z"

        result, output = self.run_check(mutate)
        self.assertEqual(result, 1)
        self.assertIn("[S4] eph-en01-m1", output)

    def test_english_only_subparts_are_valid(self):
        result, output = self.run_check(lambda name, data: None)
        self.assertEqual(result, 0, output)


if __name__ == "__main__":
    unittest.main()
