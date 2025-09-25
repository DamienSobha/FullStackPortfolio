<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <?php
	// Echo and print
	echo "This is an echo statement ";
	print "This is a print statement";
	
	//Variables
	$myVariable1 = "hello Sunderland University";
	$myVariable2 = 2;
	$myVariable3 = true;
	
	echo $myVariable1;
	echo $myVariable2;
	echo $myVariable3;
	
	// Arithmetic operations
	$myRate = 9.20;
	$myHourWorked = 15;
	$myPay = $myRate * $myHourWorked;
	$CalculateTax = $myPay /5;
	$Taxes = $myPay-$CalculateTax;
	
	echo $myPay;
	echo $Taxes;
	
	// conditional statement
	
	$bank = 100;
	$used = 90;
	
	if($bank > $used)
	{
		echo $bank - $used;
	}
	else{
		echo "over limit";
		}
	
	
    ?>
    
</body>
</html>