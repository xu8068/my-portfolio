

function showDetail(name) {

    let products = {
        "简约马克杯": {
            price: "29.9 元",
            description: "简约设计，适合日常喝水和咖啡。"
        },

        "复古笔记本": {
            price: "19.9 元",
            description: "复古风格，记录生活中的灵感。"
        },
"创意台灯": {
    price: "59.9 元",
    description: "温馨柔和的灯光，适合学习和工作。"
},

"北欧风水杯": {
    price: "39.9 元",
    description: "北欧简约风格，外观时尚，适合日常使用。"
},

"创意便签本": {
    price: "12.9 元",
    description: "小巧便携，方便记录日常计划和重要事项。"
}
        
    };

    let product = products[name];

    document.getElementById("modalName").innerText = name;

    document.getElementById("modalPrice").innerText =
        "价格：" + product.price;

    document.getElementById("modalDescription").innerText =
        product.description;

    document.getElementById("productModal").style.display = "flex";

}

// 关闭商品详情
function closeDetail() {
    document.getElementById("productModal").style.display = "none";
}


// 商品搜索功能
function searchProducts() {
    let keyword = document.getElementById("searchInput").value.trim().toLowerCase();
    let products = document.querySelectorAll(".product");
    let count = 0;

    products.forEach(function(product) {
        let name = product.querySelector("h3").innerText.toLowerCase();

        if (name.includes(keyword)) {
            product.style.display = "";
            count++;
        } else {
            product.style.display = "none";
        }
    });

    document.getElementById("noResults").style.display =
        count === 0 ? "block" : "none";
}

// 商品分类筛选功能
function filterProducts(category) {
    let products = document.querySelectorAll(".product");
    let count = 0;

    products.forEach(function(product) {
        let productCategory = product.getAttribute("data-category");

        if (category === "all" || productCategory === category) {
            product.style.display = "";
            count++;
        } else {
            product.style.display = "none";
        }
    });

    // 清空搜索框
    document.getElementById("searchInput").value = "";

    // 判断是否有商品
    document.getElementById("noResults").style.display =
        count === 0 ? "block" : "none";
}
// 购物车数据
let cart = [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];
// 加入购物车
function addToCart(name) {
    let currentUser = localStorage.getItem("currentUser");

    if (!currentUser) {
        alert("请先登录，再添加商品！");
        return;
    }

    cart.push(name);

    updateCart();

    // 保存当前用户的购物车
    saveUserCart();
}
// 加载当前用户的购物车
function loadUserCart() {
    let currentUser = localStorage.getItem("currentUser");

    if (!currentUser) {
        cart = [];
        updateCart();
        return;
    }

    cart = JSON.parse(
        localStorage.getItem("cart_" + currentUser)
    ) || [];

    updateCart();
}
// 保存当前用户的购物车
function saveUserCart() {
    let currentUser = localStorage.getItem("currentUser");

    if (!currentUser) {
        return;
    }

    localStorage.setItem(
        "cart_" + currentUser,
        JSON.stringify(cart)
    );
}
// 更新购物车

function updateCart() {
    let cartList = document.getElementById("cartList");
    let cartTotal = document.getElementById("cartTotal");
    let cartCount = document.getElementById("cartCount");

    cartList.innerHTML = "";

    let products = {
        "简约马克杯": 29.9,
        "复古笔记本": 19.9,
        "创意台灯": 59.9,
        "北欧风水杯": 39.9,
        "创意便签本": 12.9
    };

    let total = 0;
    let count = 0;

    let cartGroups = {};

    cart.forEach(function(name) {
        if (cartGroups[name]) {
            cartGroups[name]++;
        } else {
            cartGroups[name] = 1;
        }
    });

    for (let name in cartGroups) {
        let quantity = cartGroups[name];

        let li = document.createElement("li");

        let info = document.createElement("span");

        info.innerText = name + " × " + quantity +
            "（" + (products[name] * quantity).toFixed(2) + "元）";

        li.appendChild(info);

        // 减少商品数量
        let minusButton = document.createElement("button");
        minusButton.innerText = "-";

        minusButton.onclick = function() {
            let index = cart.indexOf(name);

            if (index !== -1) {
                cart.splice(index, 1);
            }

            updateCart();
            saveUserCart();
        };

        // 增加商品数量
        let plusButton = document.createElement("button");
        plusButton.innerText = "+";

        plusButton.onclick = function() {
            cart.push(name);

            updateCart();
            saveUserCart();
        };

        li.appendChild(minusButton);
        li.appendChild(plusButton);

        // 删除商品
        let deleteButton = document.createElement("button");
        deleteButton.innerText = "删除";

        deleteButton.onclick = function() {
            cart = cart.filter(function(item) {
                return item !== name;
            });

            updateCart();
            saveUserCart();
        };

        li.appendChild(deleteButton);
        cartList.appendChild(li);

        total += products[name] * quantity;
        count += quantity;
    }

    cartTotal.innerText = total.toFixed(2);
    cartCount.innerText = count;

    if (cart.length === 0) {
        cartList.innerHTML = "<li>购物车还是空的</li>";
    }
}

// 购物车结算功能
// 生成订单确认页面
function checkout() {
    let currentUser = localStorage.getItem("currentUser");

    if (!currentUser) {
        alert("请先登录，再进行结算！");
        return;
    }
    if (cart.length === 0) {
        alert("购物车还是空的，请先添加商品！");
        return;
    }

    let products = {
        "简约马克杯": 29.9,
        "复古笔记本": 19.9,
        "创意台灯": 59.9,
        "北欧风水杯": 39.9,
        "创意便签本": 12.9
    };

    // 生成订单编号
    let orderId = "ORD" + Date.now();

    document.getElementById("orderId").innerText = orderId;

    let orderDetails = document.getElementById("orderDetails");

    orderDetails.innerHTML = "";

    let total = 0;
    let groups = {};

    cart.forEach(function(name) {
        groups[name] = (groups[name] || 0) + 1;
    });

    for (let name in groups) {
        let quantity = groups[name];

        let p = document.createElement("p");

        p.innerText = name + " × " + quantity +
            " = " + (products[name] * quantity).toFixed(2) + " 元";

        orderDetails.appendChild(p);

        total += products[name] * quantity;
    }

    document.getElementById("orderTotal").innerText =
        total.toFixed(2);

    document.getElementById("orderConfirm").style.display = "block";

    document.getElementById("orderConfirm").scrollIntoView({
        behavior: "smooth"
    });
}
// 确认订单
function confirmOrder() {
    let currentUser = localStorage.getItem("currentUser");

    if (!currentUser) {
        alert("请先登录，再提交订单！");
        return;
    }
    if (cart.length === 0) {
        alert("订单数据不存在！");
        return;
    }

    alert("订单提交成功！感谢您的购买！");
orders.push({
    id: document.getElementById("orderId").innerText,
    username: localStorage.getItem("currentUser"),
    details: document.getElementById("orderDetails").innerHTML,
    total: document.getElementById("orderTotal").innerText,
    date: new Date().toLocaleString()
});

localStorage.setItem("orders", JSON.stringify(orders));
showOrders();
   // 清空购物车
cart = [];

// 更新购物车显示
updateCart();

// 保存清空后的购物车
saveUserCart();
    // 隐藏订单确认页面
    document.getElementById("orderConfirm").style.display = "none";
}

updateCart();
showOrders();
// 初始化导航栏
updateUserNav();

function showOrders() {
    let history = document.getElementById("orderHistory");

    let currentUser = localStorage.getItem("currentUser");

    let userOrders = orders.filter(function(order) {
        return order.username === currentUser;
    });

    if (userOrders.length === 0) {
        history.innerHTML = "暂无历史订单";
        return;
    }

    history.innerHTML = "";

    userOrders.forEach(function(order) {
        let index = orders.indexOf(order);

        history.innerHTML += `
            <div class="order-item">
                <p>订单编号：${order.id}</p>
                <p>商品明细：${order.details}</p>
                <p>订单金额：${order.total} 元</p>
                <p>提交时间：${order.date}</p>

                <button onclick="deleteOrder(${index})">
                    删除订单
                </button>
            </div>
        `;
    });
}

function deleteOrder(index) {
    let currentUser = localStorage.getItem("currentUser");

    // 检查订单是否属于当前用户
    if (!currentUser || !orders[index] || orders[index].username !== currentUser) {
        alert("不能删除其他用户的订单！");
        return;
    }

    let confirmDelete = confirm("确定要删除这笔订单吗？");

    if (confirmDelete) {
        orders.splice(index, 1);

        localStorage.setItem("orders", JSON.stringify(orders));

        showOrders();
    }
}
// 打开登录窗口
function showLogin() {
    document.getElementById("loginModal").style.display = "flex";
}

// 关闭登录窗口
function closeLogin() {
    document.getElementById("loginModal").style.display = "none";
}

// 打开注册窗口
function showRegister() {
    document.getElementById("registerModal").style.display = "flex";
}

// 关闭注册窗口
function closeRegister() {
    document.getElementById("registerModal").style.display = "none";
}
// 打开个人中心
function showProfile() {
    let currentUser = localStorage.getItem("currentUser");

    if (!currentUser) {
        alert("请先登录！");
        return;
    }

    document.getElementById("profileUsername").innerText =
        "用户名：" + currentUser;
let userOrders = orders.filter(function(order) {
    return order.username === currentUser;
});

document.getElementById("profileOrderCount").innerText =
    "订单数量：" + userOrders.length;
    document.getElementById("profileModal").style.display = "flex";
}

// 关闭个人中心
function closeProfile() {
    document.getElementById("profileModal").style.display = "none";
}
// 查看我的订单
function showMyOrders() {
    closeProfile();

    document.getElementById("orderHistory").scrollIntoView({
        behavior: "smooth"
    });
}

function changeUsername() {
    let newUsername = prompt("请输入新的用户名：");

    if (newUsername === null || newUsername.trim() === "") {
        alert("用户名不能为空！");
        return;
    }

    newUsername = newUsername.trim();

    let currentUser = localStorage.getItem("currentUser");

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(function(item) {
        return item.username === currentUser;
    });

    if (!user) {
        alert("没有找到当前用户！");
        return;
    }

    let exists = users.some(function(item) {
        return item.username === newUsername;
    });

    if (exists) {
        alert("这个用户名已经被注册！");
        return;
    }

    user.username = newUsername;
// 同步更新当前用户的历史订单
orders.forEach(function(order) {
    if (order.username === currentUser) {
        order.username = newUsername;
    }
});

localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", newUsername);

    updateUserNav();

    document.getElementById("profileUsername").innerText =
        "用户名：" + newUsername;

    alert("用户名修改成功！");
}

// 修改密码

function changePassword() {
    let oldPassword = prompt("请输入原密码：");

    if (oldPassword === null) {
        return;
    }

    let currentUser = localStorage.getItem("currentUser");

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(function(item) {
        return item.username === currentUser;
    });

    if (!user || oldPassword !== user.password) {
        alert("原密码错误！");
        return;
    }

    let newPassword = prompt("请输入新密码：");

    if (newPassword === null || newPassword.trim() === "") {
        alert("新密码不能为空！");
        return;
    }

    user.password = newPassword.trim();

    localStorage.setItem("users", JSON.stringify(users));

    alert("密码修改成功！");
}

// 用户注册

function register() {
    let username = document.getElementById("registerUsername").value.trim();
    let password = document.getElementById("registerPassword").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (username === "" || password === "" || confirmPassword === "") {
        alert("请填写完整信息！");
        return;
    }

    if (password !== confirmPassword) {
        alert("两次输入的密码不一致！");
        return;
    }

    let user = {
        username: username,
        password: password
    };

    // 获取所有用户
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // 检查用户名是否已经存在
    let exists = users.some(function(item) {
        return item.username === username;
    });

    if (exists) {
        alert("这个用户名已经被注册！");
        return;
    }

    // 添加新用户
    users.push(user);

    // 保存所有用户
    localStorage.setItem("users", JSON.stringify(users));

    alert("注册成功！");

    closeRegister();
}

// 用户登录
function login() {
    let username = document.getElementById("loginUsername").value;
    let password = document.getElementById("loginPassword").value;

    if (username === "" || password === "") {
        alert("请输入用户名和密码！");
        return;
    }

    // 获取所有用户
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // 根据用户名查找用户
    let user = users.find(function(item) {
        return item.username === username;
    });

    if (!user) {
        alert("请先注册账号！");
        return;
    }

    if (password === user.password) {
        alert("登录成功！欢迎回来，" + username);

        localStorage.setItem("currentUser", username);

        updateUserNav();
loadUserCart();
        closeLogin();

        // 刷新当前用户的订单
        showOrders();

    } else {
        alert("用户名或密码错误！");
    }
}
// 用户退出登录
function logout() {
    // 保存当前用户的购物车
    saveUserCart();

    // 清空页面中的购物车
    cart = [];

    updateCart();

    // 退出登录
    localStorage.removeItem("currentUser");

    updateUserNav();

    // 清空订单显示区域
    document.getElementById("orderHistory").innerHTML =
        "请先登录后查看订单";

    alert("已退出登录！");
}
// 更新导航栏状态
function updateUserNav() {
    let currentUser = localStorage.getItem("currentUser");

    let guestLinks = document.getElementById("guestLinks");
    let userInfo = document.getElementById("userInfo");
    let logoutButton = document.getElementById("logoutButton");

    if (currentUser) {
        guestLinks.style.display = "none";
        userInfo.innerText = "当前用户：" + currentUser;
        logoutButton.style.display = "inline-block";
    } else {
        guestLinks.style.display = "inline";
        userInfo.innerText = "未登录";
        logoutButton.style.display = "none";
    }
}
// 初始化多用户系统
function initializeUsers() {
    let users = JSON.parse(localStorage.getItem("users"));

    // 如果还没有用户列表，就迁移原来的用户
    if (!users) {
        let oldUser = JSON.parse(localStorage.getItem("user"));

        if (oldUser) {
            users = [oldUser];
        } else {
            users = [];
        }

        localStorage.setItem("users", JSON.stringify(users));
    }
}

// 执行初始化
initializeUsers();