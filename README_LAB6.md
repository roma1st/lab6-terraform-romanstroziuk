# Лабораторна робота №6: Terraform

Цей шаблон містить 2 готові варіанти виконання:
- `terraform/vercel` (PaaS, Vercel)
- `terraform/aws` (IaaS, AWS S3 static hosting)

## 0) Підготовка

1. Встановити Terraform (Windows):
```powershell
winget install Hashicorp.Terraform
```
2. Перевірити версію:
```powershell
terraform -v
```
3. Встановити AWS CLI (тільки для AWS варіанту):
```powershell
winget install Amazon.AWSCLI
```
4. У VS Code встановити розширення `HashiCorp Terraform`.

## 1) ВАРІАНТ Vercel (рекомендовано)

### 1.1 Налаштування
1. Створи токен у Vercel: Account Settings -> Tokens -> Create Token (Full Access).
2. Перейди у папку:
```powershell
cd terraform/vercel
```
3. Скопіюй приклад змінних:
```powershell
copy terraform.tfvars.example terraform.tfvars
```
4. Відкрий `terraform.tfvars` та заповни:
- `vercel_api_token`
- `student_id`
- `github_repo` (формат: `username/repo`)

### 1.2 Запуск
```powershell
terraform init
terraform fmt
terraform validate
terraform plan
terraform apply
```
Підтвердити: `yes`.

### 1.3 Результат
Після `apply` у виводі буде URL домену у форматі `lab6-<student_id>.vercel.app`.

## 2) ВАРІАНТ AWS S3

### 2.1 Налаштування IAM і CLI
1. В AWS IAM створити user для Terraform.
2. Видати права на S3 (для лаби можна `AmazonS3FullAccess`).
3. Згенерувати Access Key / Secret Key.
4. Налаштувати CLI:
```powershell
aws configure
```
Вкажи `AWS Access Key ID`, `AWS Secret Access Key`, region (наприклад `eu-central-1`), output `json`.

### 2.2 Terraform
1. Перейди у папку:
```powershell
cd terraform/aws
```
2. Скопіюй приклад змінних:
```powershell
copy terraform.tfvars.example terraform.tfvars
```
3. Заповни `terraform.tfvars`:
- `aws_region`
- `bucket_name` (глобально унікальний)

4. Запусти:
```powershell
terraform init
terraform fmt
terraform validate
terraform plan
terraform apply
```

### 2.3 Завантаження сайту
Після `apply` завантаж збірку застосунку (з ЛР1, наприклад `out` або `dist`):
```powershell
aws s3 sync ../out s3://<bucket_name>
```

## 3) Аналіз drift (обов'язково для звіту)

1. Зміни ресурс вручну у консолі (Vercel/AWS).
2. Запусти:
```powershell
terraform plan
```
3. Terraform покаже розбіжність між фактом і кодом та запропонує зміни.

## 4) Що скрінити у звіт

1. `terraform -v`
2. `terraform plan` (до apply)
3. `terraform apply` (успішне створення)
4. Панель керування хмарою:
- Vercel проєкт або AWS S3 bucket
5. Робочий URL сайту в браузері
6. Drift: змінив вручну -> `terraform plan` показав виправлення

## 5) Тема листа і структура звіту

Тема листа:
`[Розгортання Веб] Лабораторна робота №6: Terraform`

У звіті:
1. Титульна сторінка (дисципліна, № роботи, ПІБ, група)
2. Мета та завдання
3. Скріншоти з розділу 4
4. URL застосунку
5. Короткі висновки по IaC, idempotency, drift
