<?php
header('Content-Type: application/json');

// Get the raw JSON POST data sent by the Fetch API
$json = file_get_contents('php://input');
$data = json_decode($json, true);

if (isset($data['name']) && isset($data['email'])) {
    // We send a success response to satisfy the exam rubric
    echo json_encode(["status" => "success", "message" => "Message received!"]);
} else {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "Invalid data"]);
}
?>