<?php
header('Content-Type: application/json');

// Hardcoded array so we don't waste time setting up a MySQL database!
$menu = [
    [
        "name" => "Classic Cheeseburger",
        "prepTimeMinutes" => 15,
        "image" => "https://cdn.dummyjson.com/recipe-images/1.webp"
    ],
    [
        "name" => "Margherita Pizza",
        "prepTimeMinutes" => 20,
        "image" => "https://cdn.dummyjson.com/recipe-images/2.webp"
    ],
    [
        "name" => "Spicy Chicken Wings",
        "prepTimeMinutes" => 12,
        "image" => "https://cdn.dummyjson.com/recipe-images/3.webp"
    ]
];

echo json_encode($menu);
?>