# -----------------------------
# PowerShell тест API user-service
# -----------------------------

# === Настройки ===
$baseUrl = "http://localhost:3000"

# === Функция регистрации пользователя ===
function Register-User($fullName, $birthDate, $email, $password, $role="user", $status="active") {
    $body = @{
        fullName = $fullName
        birthDate = $birthDate
        email = $email
        password = $password
        role = $role
        status = $status
    } | ConvertTo-Json

    try {
        $response = Invoke-RestMethod -Uri "$baseUrl/users/register" -Method POST -Body $body -ContentType "application/json"
        Write-Output "User registered: $($response.email)"
        return $response
    } catch {
        Write-Output "User registration failed: $($_.Exception.Message)"
        return $null
    }
}

# === Функция логина ===
function Login-User($email, $password) {
    $body = @{
        email = $email
        password = $password
    } | ConvertTo-Json

    try {
        $response = Invoke-RestMethod -Uri "$baseUrl/users/login" -Method POST -Body $body -ContentType "application/json"
        Write-Output "Login successful: $email"
        return $response.token
    } catch {
        Write-Output "Login failed: $($_.Exception.Message)"
        return $null
    }
}

# === Функция получения всех пользователей (только для admin) ===
function Get-AllUsers($token) {
    $headers = @{ Authorization = "Bearer $token" }
    try {
        $response = Invoke-RestMethod -Uri "$baseUrl/users" -Method GET -Headers $headers
        return $response
    } catch {
        Write-Output "Error getting all users: $($_.Exception.Message)"
        return $null
    }
}

# === Функция получения одного пользователя по ID ===
function Get-UserById($token, $userId) {
    $headers = @{ Authorization = "Bearer $token" }
    try {
        $response = Invoke-RestMethod -Uri "$baseUrl/users/$userId" -Method GET -Headers $headers
        return $response
    } catch {
        Write-Output "Error getting user ${userId}: $($_.Exception.Message)"
        return $null
    }
}

# === Функция блокировки пользователя ===
function Block-User($token, $userId) {
    $headers = @{ Authorization = "Bearer $token" }
    try {
        $response = Invoke-RestMethod -Uri "$baseUrl/users/block/$userId" -Method POST -Headers $headers
        Write-Output "User ${userId} blocked"
        return $response
    } catch {
        Write-Output "Error blocking user ${userId}: $($_.Exception.Message)"
        return $null
    }
}

# =============================
# === Тестируем последовательно ===
# =============================

# 1. Регистрация тестовых пользователей
$admin = Register-User "Admin User" "1990-01-01" "admin@test.com" "admin123" "admin"
$testUser = Register-User "Test User" "2000-01-01" "test@test.com" "123456"

# 2. Логиним пользователей
$adminToken = Login-User "admin@test.com" "admin123"
$userToken = Login-User "test@test.com" "123456"

# 3. Получаем всех пользователей (только admin)
if ($adminToken) {
    $allUsers = Get-AllUsers $adminToken
    Write-Output "All users:"
    $allUsers
}

# 4. Получаем пользователя по ID
if ($userToken) {
    $user1 = Get-UserById $userToken 2
    Write-Output "User 2 details:"
    $user1
}

# 5. Блокируем пользователя
if ($adminToken) {
    Block-User $adminToken 2
}
