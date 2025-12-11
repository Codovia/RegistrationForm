$(document).ready(function () {

    function validateField(fieldId, fieldName) {
        var value = $('#' + fieldId).val();
        var errorId = '#' + fieldId + '-error';

        if (value == '') {
            $(errorId).text(fieldName + ' is required');
            $('#' + fieldId).addClass('error').removeClass('valid');
            return false;
        } else if (value.length < 2 && (fieldId == 'firstName' || fieldId == 'lastName')) {
            $(errorId).text(fieldName + ' must be at least 2 characters');
            $('#' + fieldId).addClass('error').removeClass('valid');
            return false;
        } else if (fieldId == 'email' && value.indexOf('@') == -1) {
            $(errorId).text('Please enter a valid email');
            $('#' + fieldId).addClass('error').removeClass('valid');
            return false;
        } else if (fieldId == 'phone' && value.length < 10) {
            $(errorId).text('Phone must be at least 10 digits');
            $('#' + fieldId).addClass('error').removeClass('valid');
            return false;
        } else if (fieldId == 'dateOfBirth' && value != '') {
            var dob = new Date(value);
            var today = new Date();
            var age = today.getFullYear() - dob.getFullYear();
            var monthDiff = today.getMonth() - dob.getMonth();
            if (monthDiff < 0 || (monthDiff == 0 && today.getDate() < dob.getDate())) {
                age--;
            }
            if (age < 13) {
                $(errorId).text('You must be at least 13 years old to register');
                $('#' + fieldId).addClass('error').removeClass('valid');
                return false;
            } else if (age > 100) {
                $(errorId).text('Please enter a valid date of birth');
                $('#' + fieldId).addClass('error').removeClass('valid');
                return false;
            }
        } else if (fieldId == 'password' && value.length < 6) {
            $(errorId).text('Password must be at least 6 characters');
            $('#' + fieldId).addClass('error').removeClass('valid');
            return false;
        } else if (fieldId == 'password' && value.length >= 6) {
            var hasLowercase = /[a-z]/.test(value);
            var hasUppercase = /[A-Z]/.test(value);
            var hasNumber = /[0-9]/.test(value);

            if (!hasLowercase) {
                $(errorId).text('Password must contain at least one lowercase letter');
                $('#' + fieldId).addClass('error').removeClass('valid');
                return false;
            } else if (!hasUppercase) {
                $(errorId).text('Password must contain at least one uppercase letter');
                $('#' + fieldId).addClass('error').removeClass('valid');
                return false;
            } else if (!hasNumber) {
                $(errorId).text('Password must contain at least one number');
                $('#' + fieldId).addClass('error').removeClass('valid');
                return false;
            }
        } else if (fieldId == 'address' && value.length < 10) {
            $(errorId).text('Address must be at least 10 characters');
            $('#' + fieldId).addClass('error').removeClass('valid');
            return false;
        }

        $(errorId).text('');
        $('#' + fieldId).removeClass('error').addClass('valid');
        return true;
    }

    function checkTerms() {
        var terms = $('#terms').is(':checked');
        if (terms == false) {
            $('#terms-error').text('You must agree to terms');
            return false;
        } else {
            $('#terms-error').text('');
            return true;
        }
    }

    $('#firstName').blur(function () {
        validateField('firstName', 'First name');
    });

    $('#firstName').on('input', function () {
        validateField('firstName', 'First name');
    });

    $('#lastName').blur(function () {
        validateField('lastName', 'Last name');
    });

    $('#lastName').on('input', function () {
        validateField('lastName', 'Last name');
    });

    $('#email').blur(function () {
        validateField('email', 'Email');
    });

    $('#email').on('input', function () {
        validateField('email', 'Email');
    });

    $('#phone').blur(function () {
        validateField('phone', 'Phone');
    });

    $('#phone').on('input', function () {
        validateField('phone', 'Phone');
    });

    $('#dateOfBirth').blur(function () {
        validateField('dateOfBirth', 'Date of birth');
    });

    $('#dateOfBirth').change(function () {
        validateField('dateOfBirth', 'Date of birth');
    });

    $('#gender').change(function () {
        validateField('gender', 'Gender');
    });

    $('#course').change(function () {
        validateField('course', 'Course');
    });

    $('#address').blur(function () {
        validateField('address', 'Address');
    });

    $('#address').on('input', function () {
        validateField('address', 'Address');
    });

    $('#password').blur(function () {
        validateField('password', 'Password');
    });

    $('#password').on('input', function () {
        validateField('password', 'Password');
    });

    $('#confirmPassword').blur(function () {
        var password = $('#password').val();
        var confirmPassword = $('#confirmPassword').val();
        if (confirmPassword == '') {
            $('#confirmPassword-error').text('Please confirm password');
            $('#confirmPassword').addClass('error').removeClass('valid');
        } else if (password != confirmPassword) {
            $('#confirmPassword-error').text('Passwords do not match');
            $('#confirmPassword').addClass('error').removeClass('valid');
        } else {
            $('#confirmPassword-error').text('');
            $('#confirmPassword').removeClass('error').addClass('valid');
        }
    });

    $('#confirmPassword').on('input', function () {
        var password = $('#password').val();
        var confirmPassword = $('#confirmPassword').val();
        if (confirmPassword == '') {
            $('#confirmPassword-error').text('Please confirm password');
            $('#confirmPassword').addClass('error').removeClass('valid');
        } else if (password != confirmPassword) {
            $('#confirmPassword-error').text('Passwords do not match');
            $('#confirmPassword').addClass('error').removeClass('valid');
        } else {
            $('#confirmPassword-error').text('');
            $('#confirmPassword').removeClass('error').addClass('valid');
        }
    });

    $('#registrationForm').submit(function (e) {
        e.preventDefault();

        var firstNameValid = validateField('firstName', 'First name');
        var lastNameValid = validateField('lastName', 'Last name');
        var emailValid = validateField('email', 'Email');
        var phoneValid = validateField('phone', 'Phone');
        var dobValid = validateField('dateOfBirth', 'Date of birth');
        var genderValid = validateField('gender', 'Gender');
        var courseValid = validateField('course', 'Course');
        var addressValid = validateField('address', 'Address');
        var passwordValid = validateField('password', 'Password');

        var password = $('#password').val();
        var confirmPassword = $('#confirmPassword').val();
        var confirmPasswordValid = true;
        if (confirmPassword == '' || password != confirmPassword) {
            $('#confirmPassword-error').text('Passwords do not match');
            $('#confirmPassword').addClass('error');
            confirmPasswordValid = false;
        }

        var termsValid = checkTerms();

        if (firstNameValid && lastNameValid && emailValid && phoneValid && dobValid && genderValid && courseValid && addressValid && passwordValid && confirmPasswordValid && termsValid) {

            $('#loading').show();

            var firstName = $('#firstName').val();
            var lastName = $('#lastName').val();
            var email = $('#email').val();
            var phone = $('#phone').val();
            var dateOfBirth = $('#dateOfBirth').val();
            var gender = $('#gender').val();
            var course = $('#course').val();
            var address = $('#address').val();
            var password = $('#password').val();

            $.ajax({
                url: 'process.php',
                type: 'POST',
                data: {
                    firstName: firstName,
                    lastName: lastName,
                    email: email,
                    phone: phone,
                    dateOfBirth: dateOfBirth,
                    gender: gender,
                    course: course,
                    address: address,
                    password: password
                },
                success: function (response) {
                    $('#loading').hide();
                    $('.container').html(response);
                },
                error: function () {
                    $('#loading').hide();
                    alert('Error submitting form');
                }
            });
        } else {
            alert('Please fill all fields correctly');
        }
    });

    $('.reset-btn').click(function () {
        $('input').removeClass('error');
        $('input').removeClass('valid');
        $('select').removeClass('error');
        $('select').removeClass('valid');
        $('textarea').removeClass('error');
        $('textarea').removeClass('valid');

        $('.error-message').text('');
    });

});
