<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    
    $firstName = $_POST['firstName'];
    $lastName = $_POST['lastName'];
    $email = $_POST['email'];
    $phone = $_POST['phone'];
    $dateOfBirth = $_POST['dateOfBirth'];
    $gender = $_POST['gender'];
    $course = $_POST['course'];
    $address = $_POST['address'];
    $password = $_POST['password'];
    
    $errors = array();
    
    if ($firstName == '') {
        $errors[] = "First name is required";
    } elseif (strlen($firstName) < 2) {
        $errors[] = "First name must be at least 2 characters";
    } elseif (!preg_match("/^[a-zA-Z ]*$/", $firstName)) {
        $errors[] = "First name can only contain letters and spaces";
    }
    
    if ($lastName == '') {
        $errors[] = "Last name is required";
    } elseif (strlen($lastName) < 2) {
        $errors[] = "Last name must be at least 2 characters";
    } elseif (!preg_match("/^[a-zA-Z ]*$/", $lastName)) {
        $errors[] = "Last name can only contain letters and spaces";
    }
    
    if ($email == '') {
        $errors[] = "Email is required";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Invalid email format";
    }
    
    if ($phone == '') {
        $errors[] = "Phone is required";
    } else {
        $phoneDigits = preg_replace('/[^0-9]/', '', $phone);
        if (strlen($phoneDigits) < 10) {
            $errors[] = "Phone number must be at least 10 digits";
        }
    }
    
    if ($dateOfBirth == '') {
        $errors[] = "Date of birth is required";
    } else {
        $dob = new DateTime($dateOfBirth);
        $today = new DateTime();
        $age = $today->diff($dob)->y;
        
        if ($age < 13) {
            $errors[] = "You must be at least 13 years old to register";
        } elseif ($age > 100) {
            $errors[] = "Please enter a valid date of birth";
        }
    }
    
    if ($gender == '') {
        $errors[] = "Gender is required";
    }
    
    if ($course == '') {
        $errors[] = "Course is required";
    }
    
    if ($address == '') {
        $errors[] = "Address is required";
    } elseif (strlen($address) < 10) {
        $errors[] = "Address must be at least 10 characters";
    }
    
    if ($password == '') {
        $errors[] = "Password is required";
    } elseif (strlen($password) < 6) {
        $errors[] = "Password must be at least 6 characters";
    } elseif (!preg_match("/[a-z]/", $password)) {
        $errors[] = "Password must contain at least one lowercase letter";
    } elseif (!preg_match("/[A-Z]/", $password)) {
        $errors[] = "Password must contain at least one uppercase letter";
    } elseif (!preg_match("/[0-9]/", $password)) {
        $errors[] = "Password must contain at least one number";
    }
    
    if (count($errors) > 0) {
        ?>
        <div style='background: white; padding: 20px; border: 1px solid gray;'>
            <h2 style='color: red;'>Registration Failed</h2>
            <p>Please fix the following errors:</p>
            <ul>
                <?php
                foreach ($errors as $error) {
                    echo "<li style='color: red;'>$error</li>";
                }
                ?>
            </ul>
            <a href='index.html' style='background: blue; color: white; padding: 10px 20px; text-decoration: none;'>Go Back</a>
        </div>
        <?php
    } else {
        
        $registrationID = strtoupper(substr($firstName, 0, 3) . substr($lastName, 0, 3) . rand(1000, 9999));
        
        $dob = new DateTime($dateOfBirth);
        $today = new DateTime();
        $age = $today->diff($dob)->y;
        $formattedDOB = $dob->format('F j, Y');
        $formattedDate = $today->format('F j, Y \a\t g:i:s A');
        
        ?>
        
        <!DOCTYPE html>
        <html>
        <head>
            <title>Registration Successful</title>
            <link rel='stylesheet' href='styles.css'>
        </head>
        <body>
        
        <div class='result-container'>
            <div class='result-header'>
                <h2>Registration Successful!</h2>
                <p>Welcome to our system</p>
            </div>
            <div class='result-content'>
                
                <div style='background: lightgreen; padding: 15px; margin-bottom: 20px;'>
                    <h3>Registration Details</h3>
                    <p><strong>Registration ID:</strong> <?php echo $registrationID; ?></p>
                    <p><strong>Registration Date:</strong> <?php echo $formattedDate; ?></p>
                </div>
                
                <h3>Your Information</h3>
                
                <div class='result-item'>
                    <label>Full Name:</label>
                    <span><?php echo $firstName . " " . $lastName; ?></span>
                </div>
                
                <div class='result-item'>
                    <label>Email:</label>
                    <span><?php echo $email; ?></span>
                </div>
                
                <div class='result-item'>
                    <label>Phone:</label>
                    <span><?php echo $phone; ?></span>
                </div>
                
                <div class='result-item'>
                    <label>Date of Birth:</label>
                    <span><?php echo $formattedDOB . " (Age: " . $age . " years)"; ?></span>
                </div>
                
                <div class='result-item'>
                    <label>Gender:</label>
                    <span><?php echo $gender; ?></span>
                </div>
                
                <div class='result-item'>
                    <label>Course:</label>
                    <span><?php echo $course; ?></span>
                </div>
                
                <div class='result-item'>
                    <label>Address:</label>
                    <span><?php echo $address; ?></span>
                </div>
                
                <div class='result-item'>
                    <label>Password:</label>
                    <span>******** (hidden)</span>
                </div>
                
                <div style='background: lightyellow; padding: 15px; margin: 20px 0;'>
                    <h4>Next Steps</h4>
                    <ul>
                        <li>Check your email</li>
                        <li>Your ID: <?php echo $registrationID; ?></li>
                        <li>Keep this information safe</li>
                    </ul>
                </div>
                
                <div style='text-align: center;'>
                    <a href='index.html' class='back-btn'>Register Another Student</a>
                </div>
                
            </div>
        </div>
        
        </body>
        </html>
        
        <?php
    }
    
} else {
    header("Location: index.html");
}
?>
