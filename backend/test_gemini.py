import os
import sys
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv(os.path.join(os.path.dirname(__file__), '.env'))

api_key = (os.getenv('GEMINI_API_KEY') or '').strip()
if not api_key:
    print('ERROR: GEMINI_API_KEY is not set. Add it to backend/.env or your environment variables.')
    sys.exit(1)

genai.configure(api_key=api_key)
model = genai.GenerativeModel('gemini-1.5-flash')
try:
    response = model.generate_content('Hello')
    print('OUTPUT:', response.text)
except Exception as e:
    print('ERROR:', e)
