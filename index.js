const express = require('express');
const app = express();
const fs = require('fs');

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/',function(req,res){
    fs.readdir(`./files`,function(err,files){
       res.render('index',{files: files}); 
    })
})


app.post('/createTask', function(req, res) {
    const title = req.body.title;
    const content = req.body.content;

    fs.writeFile(`./files/${title.split(" ").join("")}.txt`, content, function(err) {
        if (err) {
            return res.status(500).send("Error creating task");
        }

        res.redirect('/');
    });
});

app.get('/files/:filename',function(req,res){
    fs.readFile(`./files/${req.params.filename}`,"utf-8",function(err,filedata){
        res.render('show',{filename: req.params.filename,filedata: filedata})
    })
});

app.get('/edit/:filename',function(req,res){
    res.render('edit',{filename: req.params.filename});
});

app.post('/edit',function(req,res){
    fs.rename(`./files/${req.body.prev}`,`./files/${req.body.new}`,function(err){
        res.redirect("/");
    })
});
app.listen(3000);