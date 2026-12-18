FROM python:3.12-slim
WORKDIR /application
COPY backend/requirements.txt ./requirements.txt
RUN pip install --no-cache-dir -r requirements.txt
COPY backend/app ./app
COPY data /data-source
ENV DATABASE_URL=sqlite:////database/antibio_guard.db
EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
