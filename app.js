const express = require('express');
const app = express();
const path = require('path');
app.use(express.json());


app.use(express.urlencoded({ extended: true })); 
app.use(express.static(path.join(__dirname, 'public')));   
app.set('view engine', 'ejs');   

app.get('/', (req, res) => {
    // res.send('Hello World!');
    res.render('index', { success: null,
    userData: null });
});

//home route  if your route is inner of public folder then you will create this route
app.get('/home', (req, res) => {
    res.render('home', {
       welcomeMessage: 'Welcome to the Home Page Design By Deepak Yadav !' 
    });
});

// index route hai isme index page render hoga and isse registration page ka code open hoga 
app.get('/index', (req, res) =>{
    res.render('index', { success: null,
    userData: null });    
});

app.post('/index',(req, res) =>{
    //User ne jo form me data fill kiya tha
    //wo req.body me aata hai.
    const { username, password, number, email } = req.body;

    console.log('Username:', username);     //iska use krne se value ko server ke console me printkrega
    console.log('Password:', password);   //iska use krne se value ko server ke console me printkrega
    console.log('Number:', number);   //iska use krne se value ko server ke console me printkrega
    console.log('Email:', email);   //iska use krne se value ko server ke console me printkrega
    //res.send('Form data received successfully!');
    res.render('loginData',{
        userData: req.body,
    })
 })

//register route hai isme register page render hoga and isse registration page ka code open hoga
app.get('/register', (req, res) =>{
    res.render('register',{ success: null, });
})

//registration form se data post request ke through server par aayega aur uske baad us data ko console me print karega
app.post('/register',(req, res)=>{
    const { StudentName, FatherName, MotherName, Address, City, State, PinCode, MobileNumber } = req.body;

    console.log('Student Name:', StudentName);
    console.log('Father Name:', FatherName);
    console.log('Mother Name:', MotherName);
    console.log('Address:', Address);
    console.log('City:', City);
    console.log('State:', State);
    console.log('Pin Code:', PinCode);
    console.log('Mobile Number:', MobileNumber);

    res.render('success', {
         //success: 'Registration successful!',
         userData: req.body });
})


app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
