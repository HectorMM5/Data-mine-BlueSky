FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1 

WORKDIR /app

COPY requirements.txt .
RUN pip install --upgrade pip && pip install -r requirements.txt

RUN playwright install --with-deps

COPY BSKY/ .

EXPOSE 8000

CMD ["uvicorn", "BSKYService:app", "--host", "0.0.0.0", "--port", "8000"]
