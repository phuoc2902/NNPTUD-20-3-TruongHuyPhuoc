var express = require('express');
var router = express.Router();
let userController = require('../controllers/users')
let { RegisterValidator, handleResultValidator, ChangePasswordValidator } = require('../utils/validatorHandler')
let bcrypt = require('bcrypt')
let jwt = require('jsonwebtoken')
let {checkLogin} = require('../utils/authHandler')
let fs = require('fs')
let path = require('path')

// Load private key for RS256
const privateKey = fs.readFileSync(path.join(__dirname, '../keys/private.pem'), 'utf8');

/* GET home page. */
router.post('/register', RegisterValidator, handleResultValidator, async function (req, res, next) {
    try {
        let newUser = userController.CreateAnUser(
            req.body.username,
            req.body.password,
            req.body.email,
            "69aa8360450df994c1ce6c4c"
        );
        await newUser.save()
        res.send({
            message: "dang ki thanh cong"
        })
    } catch (error) {
        res.status(400).send({
            error: error.message || "Dang ki that bai"
        })
    }
});
router.post('/login', async function (req, res, next) {
    let { username, password } = req.body;
    let getUser = await userController.FindByUsername(username);
    if (!getUser) {
        res.status(403).send("tai khoan khong ton tai")
    } else {
        if (getUser.lockTime && getUser.lockTime > Date.now()) {
            res.status(403).send("tai khoan dang bi ban");
            return;
        }
        if (bcrypt.compareSync(password, getUser.password)) {
            await userController.SuccessLogin(getUser);
            // Sign token using RS256 algorithm with private key
            let token = jwt.sign({
                id: getUser._id
            }, privateKey, {
                algorithm: 'RS256',
                expiresIn: '30d'
            })
            res.send(token)
        } else {
            await userController.FailLogin(getUser);
            res.status(403).send("thong tin dang nhap khong dung")
        }
    }

});
router.get('/me', checkLogin, function (req, res, next) {
    res.send(req.user)
})

router.post('/changepassword', checkLogin, ChangePasswordValidator, handleResultValidator, async function (req, res, next) {
    try {
        let { oldpassword, newpassword } = req.body;
        let user = req.user;

        // Verify old password
        if (!bcrypt.compareSync(oldpassword, user.password)) {
            return res.status(403).send({
                error: "mat khau cu không dung"
            })
        }

        // Change password
        let result = await userController.ChangePassword(user._id, newpassword);
        if (result) {
            res.send({
                message: "doi mat khau thanh cong"
            })
        }
    } catch (error) {
        res.status(400).send({
            error: error.message || "Doi mat khau that bai"
        })
    }
})

module.exports = router;
