
import os
import time

from google import genai
from google.genai import types
from google.genai.errors import ServerError


GEMINI_MODEL = "gemini-3.5-flash-lite"


def generate_ai_response(prompt):
    """
    Generate an AI response using the Gemini API.
    Automatically retries temporary Gemini server errors.
    """

    api_key = os.getenv("GEMINI_API_KEY")

    if not api_key:
        raise ValueError("Gemini API key is not configured.")

    client = genai.Client(
        api_key=api_key,
        http_options=types.HttpOptions(timeout=60000)
    )

    max_attempts = 3

    for attempt in range(max_attempts):
        try:
            response = client.models.generate_content(
                model=GEMINI_MODEL,
                contents=prompt
            )

            if not response.text:
                raise ValueError("Gemini returned an empty response.")

            return response.text.strip()

        except ServerError as e:
            status_code = getattr(e, "code", None) or getattr(e, "status_code", None)

            # Retry only temporary server errors.
            if status_code not in (500, 502, 503, 504):
                raise

            if attempt == max_attempts - 1:
                raise

            wait_time = 2 ** (attempt + 1)
            print(
                f"Gemini temporarily unavailable. "
                f"Retrying in {wait_time} seconds..."
            )

            time.sleep(wait_time)
