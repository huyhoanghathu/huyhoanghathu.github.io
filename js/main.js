/* Dựng thiệp từ js/config.js. Không cần sửa file này. */
(function () {
  const C = window.WEDDING;
  // Tải lại trang thì luôn bắt đầu từ phong bì, đầu trang
  history.scrollRestoration = "manual";
  window.scrollTo(0, 0);
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  const DOW = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];
  const pad = (n) => String(n).padStart(2, "0");
  // Ngày giờ trong config luôn hiểu theo giờ Việt Nam
  const parts = (s) => {
    const [d, t] = s.split("T");
    const [y, m, day] = d.split("-").map(Number);
    return { y, m, day, time: t, dow: DOW[new Date(Date.UTC(y, m - 1, day)).getUTCDay()] };
  };

  // ----- Khách được mời: ?to=Tên&ben=gai|trai -----
  const params = new URLSearchParams(location.search);
  // Xem thử trên máy mà link chưa có tên thì hiện tên mẫu. Trên mạng thì không.
  const isPreview = ["localhost", "127.0.0.1"].includes(location.hostname);
  // Trang riêng của từng khách (do cong-cu/tao-trang-khach.py tạo) có sẵn tên trong window.KHACH
  const K = window.KHACH || {};
  const guest = (params.get("to") || K.to || (isPreview && C.previewGuest) || "").trim();
  const side = (params.get("ben") || K.ben || "").toLowerCase();
  const so = (params.get("so") || K.so || "").replace(/\D/g, ""); // số phân biệt khách trùng tên, chỉ ghi vào Sheet
  // {bạn} trong câu chữ đổi thành tên khách, không có tên thì giữ chữ gốc
  const toGuest = (t) => t.replace(/\{([^}]+)\}/g, (_, w) => guest || w);
  // Thiệp nhà trai: tên chú rể đứng trước. Còn lại: tên cô dâu đứng trước
  const groomFirst = side === "trai";
  const couple = groomFirst ? [C.groom.name, C.bride.name] : [C.bride.name, C.groom.name];
  if (groomFirst) {
    document.body.classList.add("groom-first");
    document.querySelectorAll(".names").forEach((n) => n.append(n.querySelector(".n-thu")));
    $("doi-ta").src = "hoatiet/doi-ta-trai.jpg";
    $("doi-ta").alt = "Chú rể Huy Hoàng, cô dâu Hà Thu";
  }
  if (guest) {
    document.querySelectorAll("[data-guest]").forEach((e) => { e.textContent = guest; });
    $("intro-guest").textContent = guest;
    $("intro-to").hidden = false;
    $("f-attend-q").textContent = guest + " sẽ đến chứ?";
  }
  const ev = C.events[0]; // tiệc chính, dùng cho ngày giờ và địa chỉ trên thiệp
  const day = parts(ev.datetime);

  // ----- Phong bì: chạm một lần thì mở rồi tự vào thiệp, chạm thêm lần nữa thì vào ngay -----
  const initial = (n) => n.split(" ").pop().charAt(0);
  $("seal").textContent = couple.map(initial).join("");
  $("l-name-1").textContent = couple[0];
  $("l-name-2").textContent = couple[1];
  $("l-date").textContent = pad(day.day) + " · " + pad(day.m) + " · " + day.y;
  $("l-place").textContent = ev.address.split(", ").slice(-2).join(" · ");
  const intro = $("intro");
  const envBtn = $("envelope");
  let entered = false;
  const enter = () => {
    if (entered) return;
    entered = true;
    intro.classList.add("gone");
    setTimeout(() => { intro.hidden = true; }, 850);
    document.body.classList.remove("locked");
    observeReveals();
  };
  envBtn.addEventListener("click", () => {
    if (envBtn.classList.contains("opened")) return enter();
    intro.classList.add("open");
    envBtn.classList.add("opened");
    envBtn.setAttribute("aria-label", "Vào xem thiệp");
    $("intro-hint").style.visibility = "hidden"; // giữ chỗ để phong bì không nhảy
    startMusic();
    setTimeout(enter, 2800);
  });

  // ----- Trang mở đầu + đếm ngược tới giờ đón khách -----
  [pad(day.day), pad(day.m), day.y].forEach((v, i) => {
    if (i) $("o-date").append(el("i", null, "|"));
    $("o-date").append(String(v));
  });
  const target = new Date(ev.datetime + ":00+07:00").getTime();
  const cells = [...$("countdown").querySelectorAll("b")];
  const tick = () => {
    const s = Math.floor((target - Date.now()) / 1000);
    if (s <= 0) {
      clearInterval(timer);
      $("cd-title").hidden = true;
      $("countdown").className = "count today";
      $("countdown").textContent = "Just married";
      return;
    }
    [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].forEach((v, i) => { cells[i].textContent = pad(v); });
  };
  const timer = setInterval(tick, 1000);
  tick();

  // ----- Lời mời chính -----
  [["groom", "fam-groom"], ["bride", "fam-bride"]].forEach(([k, id]) => {
    const f = C.families[k];
    $(id).append(el("b", null, f.label), el("span", null, f.father), el("span", null, f.mother));
  });
  $("i-when").append("Được tổ chức vào", el("br"), day.time + " · " + day.dow);
  $("i-month").textContent = "Tháng " + day.m;
  $("i-day").textContent = pad(day.day);
  $("i-year").textContent = "Năm " + day.y;
  $("i-lunar").textContent = ev.lunar ? "( " + ev.lunar + " )" : "";
  $("i-venue").textContent = ev.venue;
  $("i-address").textContent = ev.address;
  $("i-map").href = ev.mapUrl || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(ev.address);

  C.story.forEach((t) => $("story-text").append(el("p", null, toGuest(t))));

  // ----- Album: vuốt ngang để xoay vòng, bấm ảnh bên cạnh để chuyển, bấm ảnh giữa để phóng to -----
  const flow = $("flow");
  const N = C.gallery.length;
  const mod = (i) => ((i % N) + N) % N;
  let pos = 0; // vị trí đang xem, là số lẻ khi đang kéo
  const draw = () => {
    const cur = mod(Math.round(pos));
    [...flow.children].forEach((b, i) => {
      let d = mod(i - pos);
      if (d > N / 2) d -= N;
      const a = Math.abs(d);
      const t = Math.max(-1, Math.min(1, d));
      b.style.transform = "translateX(" + (t * 66 + (d - t) * 50) + "%) translateZ(" + -22 * a + "cqw) rotateY(" + t * 32 + "deg)";
      b.style.opacity = a <= 1 ? 1 : Math.max(0, 1 - (a - 1) * .5);
      b.style.visibility = a < 2.9 ? "visible" : "hidden";
      b.style.zIndex = 100 - Math.round(a * 10);
      b.tabIndex = i === cur ? 0 : -1;
    });
    $("flow-count").textContent = cur + 1 + " / " + N;
  };
  const go = (i) => { pos = i; draw(); };
  let drag = null;
  let moved = false; // vừa kéo thì không tính là bấm
  C.gallery.forEach((src, i) => {
    const b = el("button");
    b.type = "button";
    b.setAttribute("aria-label", "Ảnh cưới " + (i + 1));
    const img = el("img");
    img.src = src;
    img.alt = "";
    img.loading = "lazy";
    img.draggable = false;
    b.append(img);
    b.addEventListener("click", () => {
      if (moved) return;
      let d = mod(i - pos);
      if (d > N / 2) d -= N;
      if (d) return go(pos + d);
      $("lightbox-img").src = src;
      $("lightbox").hidden = false;
    });
    flow.append(b);
  });
  flow.addEventListener("pointerdown", (e) => {
    if (e.button) return;
    moved = false;
    drag = { id: e.pointerId, x: e.clientX, t: e.timeStamp, pos };
  });
  flow.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    if (!moved && Math.abs(dx) < 8) return;
    if (!moved) { moved = true; flow.classList.add("drag"); flow.setPointerCapture(drag.id); }
    pos = drag.pos - dx / (flow.clientWidth * .45);
    draw();
  });
  const drop = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const { x, t, pos: from } = drag;
    drag = null;
    flow.classList.remove("drag");
    if (!moved) return;
    const dx = e.clientX - x;
    // vuốt nhanh thì sang ít nhất một ảnh
    const quick = e.type === "pointerup" && Math.abs(dx) > 24 && e.timeStamp - t < 300;
    const to = Math.round(pos);
    go(quick && to === from ? from - Math.sign(dx) : to);
  };
  flow.addEventListener("pointerup", drop);
  flow.addEventListener("pointercancel", drop);
  flow.addEventListener("keydown", (e) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!step) return;
    e.preventDefault();
    go(pos + step);
  });
  draw();
  $("lightbox").addEventListener("click", () => { $("lightbox").hidden = true; });

  // ----- Lời chúc của khách (đọc từ Google Sheet) -----
  const addWish = (w, top) => {
    const box = el("div", "wish");
    box.append(el("b", null, w.name), el("p", null, w.message));
    $("wish-list")[top ? "prepend" : "append"](box);
    $("wish-empty").hidden = true;
  };
  if (C.rsvpEndpoint) {
    fetch(C.rsvpEndpoint).then((r) => r.json()).then((list) => list.forEach((w) => addWish(w))).catch(() => {});
  }

  // ----- Đếm lượt mở thiệp: ghi tên trên link và thời gian vào Sheet, không lấy thông tin gì khác -----
  // Mở một link có thêm ?khongdem=1 thì máy đó không bị đếm nữa (để cô dâu chú rể tự xem thử)
  try {
    if (params.has("khongdem")) localStorage.setItem("khong-dem", "1");
    if (C.rsvpEndpoint && !isPreview && !localStorage.getItem("khong-dem")) {
      fetch(C.rsvpEndpoint, {
        method: "POST",
        mode: "no-cors",
        keepalive: true,
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ type: "mo", invitedAs: guest + (so ? " (số " + so + ")" : ""), side, page: location.pathname }),
      }).catch(() => {});
    }
  } catch (_) {}

  // ----- Xác nhận tham dự -----
  if (guest) $("f-name").value = guest;
  if (side === "gai" || side === "trai") $("f-side").value = side;
  const form = $("rsvp-form");
  const err = $("form-error");
  const showErr = (msg) => { err.textContent = toGuest(msg); err.hidden = !msg; };
  $("f-attend").addEventListener("change", () => { $("f-count").hidden = $("f-attend").value === "Không thể đến"; });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    showErr("");
    const name = $("f-name").value.trim();
    const attend = $("f-attend").value;
    const attending = attend === "Sẽ đến";
    if (!name) return showErr("{Bạn} vui lòng nhập tên.");
    if (!attend) return showErr("{Bạn} vui lòng chọn sẽ đến hoặc không.");
    if (attending && !$("f-count").value) return showErr("{Bạn} vui lòng chọn số lượng tham dự.");
    if (!$("f-side").value) return showErr("{Bạn} vui lòng chọn là khách của cô dâu hay chú rể.");
    if (!C.rsvpEndpoint) return showErr("Mục xác nhận đang được chuẩn bị, {bạn} quay lại sau giúp chúng mình nhé.");
    const data = {
      name,
      attend,
      events: attending ? ev.label : "",
      count: attending ? Number($("f-count").value) : 0,
      message: $("f-msg").value.trim(),
      invitedAs: guest + (so ? " (số " + so + ")" : ""),
      side: $("f-side").value,
    };
    const btn = $("f-submit");
    btn.disabled = true;
    try {
      // Gửi kiểu no-cors và coi như thành công khi mạng không lỗi
      await fetch(C.rsvpEndpoint, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(data),
      });
      form.hidden = true;
      $("thanks").hidden = false;
      if (data.message) addWish(data, true);
    } catch (_) {
      showErr("Chưa gửi được, {bạn} kiểm tra kết nối mạng rồi bấm gửi lại.");
    } finally {
      btn.disabled = false;
    }
  });
  $("f-again").addEventListener("click", () => { $("thanks").hidden = true; form.hidden = false; });

  // ----- Hộp mừng cưới -----
  (groomFirst ? [...C.gift].reverse() : C.gift).forEach((g) => {
    const box = el("div", "qr");
    box.append(el("p", "qr-label", g.label));
    if (g.qr) {
      const img = el("img");
      img.src = g.qr;
      img.alt = "Mã QR mừng cưới " + g.label.toLowerCase();
      box.append(img);
    }
    if (g.name || g.bank || g.account) {
      const a = el("p", "acc");
      if (g.name) a.append(el("b", null, g.name), document.createElement("br"));
      if (g.bank) a.append(g.bank, document.createElement("br"));
      if (g.account) a.append(g.account);
      box.append(a);
    }
    if (g.account) {
      const copy = el("button", "link-btn", "Sao chép số tài khoản");
      copy.type = "button";
      copy.addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(g.account); copy.textContent = "Đã sao chép"; }
        catch (_) { copy.textContent = g.account; }
        setTimeout(() => { copy.textContent = "Sao chép số tài khoản"; }, 2000);
      });
      box.append(copy);
    }
    $("qr-list").append(box);
  });
  const modal = $("gift-modal");
  $("gift-open").addEventListener("click", () => { modal.hidden = false; $("gift-close").focus(); });
  $("gift-close").addEventListener("click", () => { modal.hidden = true; });
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.hidden = true; });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { modal.hidden = true; $("lightbox").hidden = true; }
  });

  toGuest(C.closing).split("\n").forEach((t) => $("closing").append(el("p", null, t)));

  // ----- Hiện dần từng phần khi cuộn tới -----
  function observeReveals() {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.remove("pre"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -10% 0px" });
    document.querySelectorAll(".reveal").forEach((s) => {
      if (s.getBoundingClientRect().top > innerHeight) { s.classList.add("pre"); io.observe(s); }
    });
  }

  // ----- Nhạc nền: chỉ có tiếng, bật khi mở phong bì. Nút nhạc chỉ hiện khi nhạc chạy được -----
  const audio = $("bgm");
  const mBtn = $("music-btn");
  function startMusic() { if (C.music) audio.play().catch(() => {}); }
  if (C.music) {
    audio.src = C.music;
    audio.preload = "auto";
    mBtn.addEventListener("click", () => (audio.paused ? audio.play() : audio.pause()));
    audio.addEventListener("playing", () => { mBtn.hidden = false; mBtn.classList.add("playing"); });
    audio.addEventListener("pause", () => mBtn.classList.remove("playing"));
  }
})();
