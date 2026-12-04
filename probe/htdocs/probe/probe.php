<?php
// Throwaway probe for the hosting capability check (docs/03-design.md, section 13).
// It prints short answers only. It never prints an account name, a server path, an address
// of the visitor or a database error text, so its output can be copied into the evidence.

session_start(); // must come before any output, because it sends a cookie
$_SESSION['count'] = ($_SESSION['count'] ?? 0) + 1;

header('Content-Type: text/plain; charset=utf-8');

echo 'php version: ', PHP_VERSION, "\n";
echo 'request method: ', $_SERVER['REQUEST_METHOD'], ', form fields received: ', count($_POST), "\n";
echo 'https seen by php: ', empty($_SERVER['HTTPS']) ? 'no' : 'yes', "\n";
echo 'forwarded protocol header: ', $_SERVER['HTTP_X_FORWARDED_PROTO'] ?? 'not set', "\n";
echo 'session counter: ', $_SESSION['count'], " (must grow by one on every reload)\n";
echo 'pdo_mysql loaded: ', extension_loaded('pdo_mysql') ? 'yes' : 'no', "\n";

// __DIR__ is htdocs/probe, so two levels up is the folder above htdocs.
$aboveHtdocs = dirname(__DIR__, 2) . '/.htaccess';
echo 'file above htdocs readable: ', @is_readable($aboveHtdocs) ? 'yes' : 'no', "\n";

// The database part runs only if the author has created config.php on the host.
$configFile = __DIR__ . '/config.php';
if (!is_file($configFile)) {
    echo "database: skipped, there is no config.php\n";
    exit;
}

$config = require $configFile;
try {
    $pdo = new PDO($config['dsn'], $config['user'], $config['password'], [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,   // report errors as exceptions
        PDO::ATTR_EMULATE_PREPARES => false,           // let MySQL prepare the statement
    ]);
    $pdo->exec('CREATE TABLE IF NOT EXISTS probe_text (t VARCHAR(60)) CHARACTER SET utf8mb4');
    $pdo->exec('DELETE FROM probe_text');

    $text = 'Сәлем, әлем! Привет, мир! ә ғ қ ң ө ұ ү һ і';
    $insert = $pdo->prepare('INSERT INTO probe_text (t) VALUES (?)');
    $insert->execute([$text]);
    $back = $pdo->query('SELECT t FROM probe_text LIMIT 1')->fetchColumn();

    echo "database: connected, prepared insert done\n";
    echo 'text came back unchanged: ', $back === $text ? 'yes' : 'no', "\n";

    $pdo->exec('DROP TABLE probe_text');
    echo "probe table removed\n";
} catch (PDOException $error) {
    // The message of the error can contain the account name, so only its code is shown.
    echo 'database: failed, error code ', $error->getCode(), "\n";
}
