document.addEventListener("DOMContentLoaded", () => {
    // 自動顯示今日日期與星期
    const today = document.getElementById("todayDate");
    if (today) {
        const now = new Date();
        const weeks = ["日", "一", "二", "三", "四", "五", "六"];
        const m = String(now.getMonth() + 1).padStart(2, "0");
        const d = String(now.getDate()).padStart(2, "0");
        const w = weeks[now.getDay()];
        today.textContent = `${m}/${d}(${w})`;
    }

    // 體重紀錄-表格新增一列
    const mytbody = document.getElementById('add-tbody');
    const myrow = document.getElementById('add-row');
    const weightForm = document.getElementById('weight-form');
    const modalEl = document.getElementById('weightModal');

    if (weightForm && mytbody && myrow) {
        const inputDate = document.getElementById('input-date');
        const inputW1 = document.getElementById('input-w1');
        const inputW2 = document.getElementById('input-w2');
        const inputW3 = document.getElementById('input-w3');

        const formatWeight = (value) => {
            const trimmed = value.trim();
            if (!trimmed) return '';
            return trimmed.toLowerCase().endsWith('kg') ? trimmed : `${trimmed}kg`;
        };

        weightForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const date = inputDate.value.trim();
            if (!date) return;

            const w1 = formatWeight(inputW1.value);
            const w2 = formatWeight(inputW2.value);
            const w3 = formatWeight(inputW3.value);

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <th scope="row" class="table-warning">${date}</th>
                <td>${w1}</td>
                <td>${w2}</td>
                <td>${w3}</td>
            `;

            mytbody.insertBefore(tr, myrow);

            weightForm.reset();
            if (modalEl) {
                bootstrap.Modal.getOrCreateInstance(modalEl).hide();
            }
        });
    }

    // 日常照護-新增照護事項
    const addTaskForm = document.getElementById('addTaskForm');
    const taskList = document.getElementById('taskList');
    if (addTaskForm && taskList) {
        addTaskForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const cat = document.getElementById('taskCat').value.trim();
            const content = document.getElementById('taskContent').value.trim();
            const id = 'task_' + Date.now();

            const li = document.createElement('li');
            li.className = 'list-group-item px-0 d-flex align-items-center justify-content-between';
            li.innerHTML = `
                <div class="d-flex align-items-center">
                    <input class="form-check-input me-2" type="checkbox" id="${id}">
                    <label class="form-check-label" for="${id}">${cat} · ${content}</label>
                </div>
            `;
            taskList.appendChild(li);

            this.reset();
            bootstrap.Modal.getOrCreateInstance(document.getElementById('addTaskModal')).hide();
        });
    }

    // 日常照護-新增餵食紀錄
    const addFeedForm = document.getElementById('addFeedForm');
    const feedList = document.getElementById('feedList');
    if (addFeedForm && feedList) {
        addFeedForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const cat = document.getElementById('feedCat').value.trim();
            const food = document.getElementById('feedFood').value.trim();
            const amount = document.getElementById('feedAmount').value.trim();

            const li = document.createElement('li');
            li.className = 'list-group-item px-0 d-flex justify-content-between align-items-center';
            li.innerHTML = `
                <div>
                    <span class="fw-semibold">${cat}</span> · ${food}
                    ${amount ? `<span class="text-muted">(${amount})</span>` : ''}
                </div>
            `;
            feedList.appendChild(li);

            this.reset();
            bootstrap.Modal.getOrCreateInstance(document.getElementById('addFeedModal')).hide();
        });
    }

    // 日常照護-新增清潔紀錄
    const addCleanForm = document.getElementById('addCleanForm');
    const cleanList = document.getElementById('cleanList');
    if (addCleanForm && cleanList) {
        addCleanForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const title = document.getElementById('cleanTitle').value.trim();
            const note = document.getElementById('cleanNote').value.trim();

            const li = document.createElement('li');
            li.className = 'list-group-item px-0 d-flex justify-content-between align-items-center';
            li.innerHTML = `
                <div>
                    <div class="fw-semibold">${title}</div>
                    ${note ? `<div class="text-muted">${note}</div>` : ''}
                </div>
            `;
            cleanList.appendChild(li);

            this.reset();
            bootstrap.Modal.getOrCreateInstance(document.getElementById('addCleanModal')).hide();
        });
    }
});

// 側邊欄亮起
document.addEventListener("DOMContentLoaded", () => {
    // 1. 取得目前網址的最後一段檔名，並解碼中文（例如 "日常照護.html"）
    const rawFileName = window.location.pathname.split("/").pop() || "首頁.html";
    const currentPage = decodeURIComponent(rawFileName);

    // 2. 取得 #sidebarLinks 底下所有的 .nav-link
    const navLinks = document.querySelectorAll("#sidebarLinks .nav-link");

    navLinks.forEach(link => {
        const hrefValue = link.getAttribute("href");
        if (!hrefValue) return;

        const linkPage = decodeURIComponent(hrefValue.split("/").pop());

        if (linkPage === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        } else {
            link.classList.remove("active");
            link.removeAttribute("aria-current");
        }
    });
});

// 健康管理-新增近期健康紀錄
const phyRecordForm = document.getElementById('phyyRecordForm');
const healthRecordList = document.getElementById('healthRecordList'); // 對應近期健康紀錄的 <ul>
const addPhyyModalEl = document.getElementById('addPhyyModal');

// 取得今天日期，格式為 YYYY/MM/DD
function getTodayFormatted() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}/${month}/${day}`;
}

phyRecordForm.addEventListener('submit', function (event) {
    event.preventDefault(); // 阻止表單送出後重新整理頁面

    const catInput = document.getElementById('phyyCat');
    const titleInput = document.getElementById('phyyTitle');
    const detailInput = document.getElementById('phyyDetail');

    const catName = catInput.value.trim();
    const titleText = titleInput.value.trim();
    const detailText = detailInput.value.trim();
    const dateText = getTodayFormatted();

    if (!catName || !titleText) return;

    // 建立 <li> 元素
    const li = document.createElement('li');
    li.className = 'list-group-item px-0 d-flex justify-content-between align-items-start';

    // 左側文字容器
    const contentDiv = document.createElement('div');

    // 第一行：貓咪名稱 · 紀錄摘要
    const titleDiv = document.createElement('div');
    titleDiv.className = 'fw-semibold';
    titleDiv.textContent = `${catName} · ${titleText}`;
    contentDiv.appendChild(titleDiv);

    // 第二行：有填寫才建立，避免出現空白行
    if (detailText) {
        const detailDiv = document.createElement('div');
        detailDiv.className = 'text-muted';
        detailDiv.textContent = detailText;
        contentDiv.appendChild(detailDiv);
    }

    // 右側日期
    const dateSpan = document.createElement('span');
    dateSpan.className = 'text-muted text-nowrap ms-2';
    dateSpan.textContent = dateText;

    li.appendChild(contentDiv);
    li.appendChild(dateSpan);

    // 新增到列表最上方（若想排在最後面可改用 appendChild）
    healthRecordList.prepend(li);

    // 重置表單並關閉 Modal
    phyRecordForm.reset();
    const modalInstance = bootstrap.Modal.getInstance(addPhyyModalEl);
    if (modalInstance) {
        modalInstance.hide();
    }
});

// 健康管理-新增疫苗紀錄
const vaccineRecordForm = document.getElementById('vaccineRecordForm');
const vaccineRecordList = document.getElementById('vaccineRecordList'); // 對應疫苗紀錄的 <ul>
const addVaccineModalEl = document.getElementById('addVaccineModal');

vaccineRecordForm.addEventListener('submit', function (event) {
    event.preventDefault(); // 阻止表單送出後重新整理頁面

    const catInput = document.getElementById('vaccineCat');
    const detailInput = document.getElementById('vaccineDetail');

    const catName = catInput.value.trim();
    const vaccineType = detailInput.value.trim();
    const dateText = getTodayFormatted();

    if (!catName || !vaccineType) return;

    // 建立 <li> 元素
    const li = document.createElement('li');
    li.className = 'list-group-item px-0 d-flex justify-content-between align-items-start';

    // 左側文字容器
    const contentDiv = document.createElement('div');

    // 標題行：貓咪名稱 · 施打疫苗種類
    const titleDiv = document.createElement('div');
    titleDiv.className = 'fw-semibold';
    titleDiv.textContent = `${catName} · ${vaccineType}`;
    contentDiv.appendChild(titleDiv);

    // 右側日期
    const dateSpan = document.createElement('span');
    dateSpan.className = 'text-muted text-nowrap ms-2';
    dateSpan.textContent = dateText;

    li.appendChild(contentDiv);
    li.appendChild(dateSpan);

    // 新增到列表最上方（若想排在最後面可改用 appendChild）
    vaccineRecordList.prepend(li);

    // 重置表單並關閉 Modal
    vaccineRecordForm.reset();
    const modalInstance = bootstrap.Modal.getInstance(addVaccineModalEl);
    if (modalInstance) {
        modalInstance.hide();
    }
});