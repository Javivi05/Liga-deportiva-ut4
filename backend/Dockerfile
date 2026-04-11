FROM php:8.2-cli

RUN apt-get update && apt-get install -y \
    git \
    curl \
    libpq-dev \
    unzip \
    && docker-php-ext-install pdo pdo_pgsql

COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

WORKDIR /var/www

COPY . .

RUN composer install --no-dev --optimize-autoloader

RUN touch /var/www/database/database.sqlite && php artisan migrate --force

RUN cp .env.example .env && php artisan key:generate

EXPOSE 10000

CMD php artisan migrate --force && php artisan serve --host 0.0.0.0 --port $PORT