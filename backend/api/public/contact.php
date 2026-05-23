<?php
declare(strict_types=1);

require_once __DIR__ . '/../../config/bootstrap.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    json_response(['success' => false, 'message' => 'Methode non autorisee.'], 405);
}

$input = json_input();
$name = clean_string($input['name'] ?? '', 120);
$email = clean_string($input['email'] ?? '', 180);
$subject = clean_string($input['subject'] ?? '', 180);
$message = clean_string($input['message'] ?? '', 5000);

if ($name === '' || $email === '' || $subject === '' || $message === '') {
    json_response(['success' => false, 'message' => 'Tous les champs sont obligatoires.'], 422);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    json_response(['success' => false, 'message' => 'Adresse email invalide.'], 422);
}

$stmt = db()->prepare('INSERT INTO contact_messages (name, email, subject, message) VALUES (:name, :email, :subject, :message)');
$stmt->execute([
    'name' => $name,
    'email' => $email,
    'subject' => $subject,
    'message' => $message,
]);

$warning = send_contact_email($name, $email, $subject, $message);

json_response([
    'success' => true,
    'message' => 'Message sauvegarde.',
    'warning' => $warning,
    'email_sent' => $warning === null,
]);

function send_contact_email(string $name, string $email, string $subject, string $message): ?string
{
    $autoload = __DIR__ . '/../../vendor/autoload.php';
    $mailConfig = __DIR__ . '/../../config/mail.php';

    if (!is_file($autoload) || !is_file($mailConfig)) {
        return "Message sauvegarde, mais PHPMailer ou mail.php n'est pas configure.";
    }

    require_once $autoload;
    $config = require $mailConfig;

    if (!is_array($config)) {
        $config = [
            'smtp_host' => defined('SMTP_HOST') ? SMTP_HOST : '',
            'smtp_username' => defined('SMTP_USERNAME') ? SMTP_USERNAME : '',
            'smtp_password' => defined('SMTP_PASSWORD') ? SMTP_PASSWORD : '',
            'smtp_port' => defined('SMTP_PORT') ? SMTP_PORT : 587,
            'smtp_secure' => 'tls',
            'from_email' => defined('SMTP_FROM_EMAIL') ? SMTP_FROM_EMAIL : '',
            'from_name' => defined('SMTP_FROM_NAME') ? SMTP_FROM_NAME : 'Portfolio Contact',
            'to_email' => defined('CONTACT_TO_EMAIL') ? CONTACT_TO_EMAIL : 'imranechahlane@gmail.com',
        ];
    }

    if (
        !class_exists('\PHPMailer\PHPMailer\PHPMailer')
        || empty($config['smtp_host'])
        || empty($config['smtp_username'])
        || empty($config['smtp_password'])
    ) {
        return "Message sauvegarde, mais la configuration SMTP est incomplete.";
    }

    try {
        $mail = new \PHPMailer\PHPMailer\PHPMailer(true);
        $mail->isSMTP();
        $mail->Host = $config['smtp_host'];
        $mail->SMTPAuth = true;
        $mail->Username = $config['smtp_username'];
        $mail->Password = $config['smtp_password'];
        $mail->SMTPSecure = ($config['smtp_secure'] ?? 'tls') === 'ssl'
            ? \PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_SMTPS
            : \PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port = (int) ($config['smtp_port'] ?? 587);
        $mail->CharSet = 'UTF-8';

        $toEmail = $config['to_email'] ?: 'imranechahlane@gmail.com';
        $fromEmail = $config['from_email'] ?: $config['smtp_username'];
        $fromName = $config['from_name'] ?: 'Portfolio Contact';

        $mail->setFrom($fromEmail, $fromName);
        $mail->Sender = $fromEmail;
        $mail->addAddress($toEmail, 'Imrane Chahlane');
        $mail->addReplyTo($email, $name);

        $safeMessage = nl2br(htmlspecialchars($message, ENT_QUOTES, 'UTF-8'));
        $mail->isHTML(true);
        $mail->Subject = '[Portfolio] ' . $subject;
        $mail->Body = "
            <h2>Nouveau message depuis le portfolio</h2>
            <p><strong>Nom:</strong> {$name}</p>
            <p><strong>Email:</strong> {$email}</p>
            <p><strong>Sujet:</strong> {$subject}</p>
            <p><strong>Message:</strong><br>{$safeMessage}</p>
        ";
        $mail->AltBody = "Nom: {$name}\nEmail: {$email}\nSujet: {$subject}\n\n{$message}";

        $mail->send();
        log_mail_event('sent', $toEmail, $subject);
        return null;
    } catch (Throwable $exception) {
        log_mail_event('failed: ' . $exception->getMessage(), $config['to_email'] ?? '', $subject);
        return "Message sauvegarde, mais l'email n'a pas ete envoye: " . $exception->getMessage();
    }
}

function log_mail_event(string $status, string $toEmail, string $subject): void
{
    $directory = __DIR__ . '/../../logs';
    if (!is_dir($directory)) {
        mkdir($directory, 0775, true);
    }

    $line = sprintf(
        "[%s] status=%s to=%s subject=%s\n",
        date('Y-m-d H:i:s'),
        $status,
        $toEmail,
        str_replace(["\r", "\n"], ' ', $subject)
    );

    file_put_contents($directory . '/mail.log', $line, FILE_APPEND);
}
