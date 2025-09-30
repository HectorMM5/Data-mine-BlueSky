FROM mcr.microsoft.com/playwright/python:v1.54.0-noble

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1
ENV PIP_DISABLE_PIP_VERSION_CHECK=1
ENV PIP_NO_CACHE_DIR=1

WORKDIR /app

# Install your Python deps (keep 'playwright==1.54.0' in requirements.txt)
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Your app code
COPY BSKY/ .

EXPOSE 8000
CMD ["uvicorn", "BSKYService:app", "--host", "0.0.0.0", "--port", "8000"]
