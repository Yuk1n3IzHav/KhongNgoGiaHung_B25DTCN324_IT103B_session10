const squad = [
    { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },
    { id: 2, name: "Tran Van B", goals: 5, position: "MF" },
    { id: 3, name: "Le Van C", goals: 0, position: "DF" },
    { id: 4, name: "Pham Van D", goals: 12, position: "FW" },
    { id: 5, name: "Dang Van E", goals: 0, position: "GK" }
];

let id = 5;

function displayPlayer() {
    console.log("Danh sách cầu thủ:");
    squad.forEach(player => {
        console.log(`Mã ${player.id} - ${player.name} (${player.position}): ${player.goals} bàn`);
    });
}

function addPlayer() {
    let name = prompt("Nhập tên cầu thủ");
    let position = prompt("Nhập vị trí");
    let goals = Number(prompt("Nhập số bàn thắng"));

    id++;

    squad.push({
        id: id,
        name: name,
        goals: goals,
        position: position
    });

    alert("Thêm cầu thủ thành công!");
}

function findPlayer() {
    let searchId = Number(prompt("Nhập ID cầu thủ cần tìm"));

    let player = squad.find(p => p.id === searchId);

    if (player) {
        alert(`${player.name} (${player.position}) - ${player.goals} bàn`);
    } else {
        alert("Không tìm thấy!");
    }
}

function updateGoals() {
    let searchId = Number(prompt("Nhập ID cầu thủ cần cập nhật"));

    let player = squad.find(p => p.id === searchId);

    if (player) {
        player.goals = Number(prompt("Nhập số bàn thắng mới"));
        alert("Cập nhật thành công!");
    } else {
        alert("Không tìm thấy!");
    }
}

function deletePlayer() {
    let searchId = Number(prompt("Nhập ID cầu thủ cần xóa"));

    let index = squad.findIndex(p => p.id === searchId);

    if (index !== -1) {
        squad.splice(index, 1);
        alert("Đã xóa!");
    } else {
        alert("Không tìm thấy!");
    }
}

let choice;

do {
    choice = Number(prompt(`--- FOOTBALL MANAGER PRO ---
1. Xem đội hình
2. Thêm cầu thủ
3. Tìm kiếm (theo ID)
4. Cập nhật bàn thắng
5. Xóa cầu thủ
0. Thoát`));

    switch (choice) {
        case 1:
            displayPlayer();
            break;
        case 2:
            addPlayer();
            break;
        case 3:
            findPlayer();
            break;
        case 4:
            updateGoals();
            break;
        case 5:
            deletePlayer();
            break;
    }

} while (choice != 0);