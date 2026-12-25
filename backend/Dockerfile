FROM php:8.2-cli

RUN apt-get update && apt-get install -y \
    git unzip libpq-dev \
    && docker-php-ext-install pdo pdo_pgsql

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html
COPY . .

ENV COMPOSER_ALLOW_SUPERUSER=1
RUN composer config --global audit.block-insecure false && \
    composer install --no-dev --optimize-autoloader --no-interaction

EXPOSE 8000
CMD php artisan serve --host=0.0.0.0 --port=${PORT:-8000}
