(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["pages/manage/space"],{

/***/ 339:
/*!****************************************************************************!*\
  !*** D:/开元研学项目文件/RuleApp-master/main.js?{"page":"pages%2Fmanage%2Fspace"} ***!
  \****************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(wx, createPage) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
__webpack_require__(/*! uni-pages */ 26);
__webpack_require__(/*! @dcloudio/uni-stat/dist/uni-stat.es.js */ 27);
var _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 25));
var _space = _interopRequireDefault(__webpack_require__(/*! ./pages/manage/space.vue */ 340));
// @ts-ignore
wx.__webpack_require_UNI_MP_PLUGIN__ = __webpack_require__;
createPage(_space.default);
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/wx.js */ 1)["default"], __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["createPage"]))

/***/ }),

/***/ 340:
/*!*********************************************************!*\
  !*** D:/开元研学项目文件/RuleApp-master/pages/manage/space.vue ***!
  \*********************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _space_vue_vue_type_template_id_23febad5___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./space.vue?vue&type=template&id=23febad5& */ 341);
/* harmony import */ var _space_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./space.vue?vue&type=script&lang=js& */ 343);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _space_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _space_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 38);

var renderjs




/* normalize component */

var component = Object(_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _space_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _space_vue_vue_type_template_id_23febad5___WEBPACK_IMPORTED_MODULE_0__["render"],
  _space_vue_vue_type_template_id_23febad5___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null,
  false,
  _space_vue_vue_type_template_id_23febad5___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "pages/manage/space.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 341:
/*!****************************************************************************************!*\
  !*** D:/开元研学项目文件/RuleApp-master/pages/manage/space.vue?vue&type=template&id=23febad5& ***!
  \****************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_space_vue_vue_type_template_id_23febad5___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./space.vue?vue&type=template&id=23febad5& */ 342);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_space_vue_vue_type_template_id_23febad5___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_space_vue_vue_type_template_id_23febad5___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_space_vue_vue_type_template_id_23febad5___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_space_vue_vue_type_template_id_23febad5___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 342:
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/开元研学项目文件/RuleApp-master/pages/manage/space.vue?vue&type=template&id=23febad5& ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  var g0 = _vm.spaceList.length
  var g1 = _vm.spaceList.length
  var l0 = _vm.__map(_vm.spaceList, function (item, index) {
    var $orig = _vm.__get_orig(item)
    var m0 = g1 > 0 ? _vm.formatDate(item.created) : null
    var m1 = g1 > 0 ? _vm.markHtml(item.text) : null
    var g2 = g1 > 0 && item.type == 0 ? item.picList.length : null
    var g3 =
      g1 > 0 && item.type == 1 && !(item.contentJson.cid == 0)
        ? item.contentJson.images.length
        : null
    var m2 =
      g1 > 0 && item.type == 1 && !(item.contentJson.cid == 0)
        ? _vm.replaceSpecialChar(item.contentJson.title)
        : null
    var m3 =
      g1 > 0 && item.type == 2 && !(item.forwardJson.id == 0)
        ? _vm.markHtml(item.forwardJson.text)
        : null
    var g4 =
      g1 > 0 && item.type == 2 && !(item.forwardJson.id == 0)
        ? item.forwardJson.picList.length
        : null
    var m4 =
      g1 > 0 && item.type == 5 && !(item.shopJson.id == 0)
        ? _vm.replaceSpecialChar(item.shopJson.title)
        : null
    var m5 =
      g1 > 0 && item.type == 5 && !(item.shopJson.id == 0)
        ? parseInt(item.shopJson.price)
        : null
    return {
      $orig: $orig,
      m0: m0,
      m1: m1,
      g2: g2,
      g3: g3,
      m2: m2,
      m3: m3,
      g4: g4,
      m4: m4,
      m5: m5,
    }
  })
  if (!_vm._isMounted) {
    _vm.e0 = function ($event) {
      _vm.isPlay = false
    }
    _vm.e1 = function ($event) {
      _vm.isPlay = false
    }
  }
  _vm.$mp.data = Object.assign(
    {},
    {
      $root: {
        g0: g0,
        g1: g1,
        l0: l0,
      },
    }
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 343:
/*!**********************************************************************************!*\
  !*** D:/开元研学项目文件/RuleApp-master/pages/manage/space.vue?vue&type=script&lang=js& ***!
  \**********************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_space_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./space.vue?vue&type=script&lang=js& */ 344);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_space_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_space_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_space_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_space_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_space_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 344:
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/开元研学项目文件/RuleApp-master/pages/manage/space.vue?vue&type=script&lang=js& ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _index = __webpack_require__(/*! ../../js_sdk/mp-storage/mp-storage/index.js */ 42);
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
var _default = {
  data: function data() {
    return {
      StatusBar: this.StatusBar,
      CustomBar: this.CustomBar,
      NavBar: this.StatusBar + this.CustomBar,
      AppStyle: this.$store.state.AppStyle,
      page: 1,
      moreText: "加载更多",
      isLoad: 0,
      token: "",
      spaceList: [],
      searchText: "",
      type: 0,
      vipDiscount: 0,
      currencyName: "",
      group: "",
      uid: 0,
      isPlay: false,
      curVideo: ""
    };
  },
  onPullDownRefresh: function onPullDownRefresh() {
    var that = this;
    that.page = 1;
    that.getSpaceList(false);
    var timer = setTimeout(function () {
      uni.stopPullDownRefresh();
    }, 1000);
  },
  onReachBottom: function onReachBottom() {
    //触底后执行的方法，比如无限加载之类的
    var that = this;
    if (that.isLoad == 0) {
      that.loadMore();
    }
  },
  onShow: function onShow() {
    var that = this;
    that.page = 1;
    if (_index.localStorage.getItem('token')) {
      that.token = _index.localStorage.getItem('token');
      that.getSpaceList(false);
    }
    if (_index.localStorage.getItem('userinfo')) {
      var userInfo = JSON.parse(_index.localStorage.getItem('userinfo'));
      that.group = userInfo.group;
    }
  },
  onLoad: function onLoad() {
    var that = this;
    that.NavBar = this.CustomBar;
    that.currencyName = that.$API.getCurrencyName();
    if (_index.localStorage.getItem('token')) {
      that.token = _index.localStorage.getItem('token');
      that.getSpaceList(false);
    }
  },
  methods: {
    back: function back() {
      uni.navigateBack({
        delta: 1
      });
    },
    loadMore: function loadMore() {
      var that = this;
      that.moreText = "正在加载中...";
      that.isLoad = 1;
      that.getSpaceList(true);
    },
    toType: function toType(i) {
      var that = this;
      that.type = i;
      that.page = 1;
      that.moreText = "加载更多";
      that.isLoad = 0;
      that.spaceList = [];
      that.getSpaceList(false);
    },
    previewImage: function previewImage(imageList, image) {
      //预览图片
      uni.previewImage({
        urls: imageList,
        current: image
      });
    },
    goPlay: function goPlay(url) {
      var that = this;
      that.curVideo = url;
      that.isPlay = true;
    },
    subText: function subText(text, num) {
      if (text.length < null) {
        return text.substring(0, num) + "……";
      } else {
        return text;
      }
    },
    replaceSpecialChar: function replaceSpecialChar(text) {
      text = text.replace(/&quot;/g, '"');
      text = text.replace(/&amp;/g, '&');
      text = text.replace(/&lt;/g, '<');
      text = text.replace(/&gt;/g, '>');
      text = text.replace(/&nbsp;/g, ' ');
      return text;
    },
    formatDate: function formatDate(datetime) {
      var datetime = new Date(parseInt(datetime * 1000));
      var year = datetime.getFullYear(),
        month = ("0" + (datetime.getMonth() + 1)).slice(-2),
        date = ("0" + datetime.getDate()).slice(-2),
        hour = ("0" + datetime.getHours()).slice(-2),
        minute = ("0" + datetime.getMinutes()).slice(-2);
      var result = year + "-" + month + "-" + date + " " + hour + ":" + minute;
      return result;
    },
    formatNumber: function formatNumber(num) {
      return num >= 1e3 && num < 1e4 ? (num / 1e3).toFixed(1) + 'k' : num >= 1e4 ? (num / 1e4).toFixed(1) + 'w' : num;
    },
    markHtml: function markHtml(text) {
      var that = this;
      text = that.replaceAll(text, "<", "&lt;");
      text = that.replaceAll(text, ">", "&gt;");
      var owoList = that.owoList;
      for (var i in owoList) {
        if (that.replaceSpecialChar(text).indexOf(owoList[i].data) != -1) {
          text = that.replaceAll(that.replaceSpecialChar(text), owoList[i].data, "<img src='/" + owoList[i].icon + "' class='tImg' />");
        }
      }
      text = that.replaceAll(text, "/r/n", "<br>");
      text = that.TransferString(text);
      return text;
    },
    TransferString: function TransferString(content) {
      var string = content;
      try {
        string = string.replace(/\r\n/g, "<br>");
        string = string.replace(/\n/g, "<br>");
      } catch (e) {
        return content;
      }
      return string;
    },
    replaceAll: function replaceAll(string, search, replace) {
      return string.split(search).join(replace);
    },
    searchTag: function searchTag() {
      var that = this;
      var searchText = that.searchText;
      that.page = 1;
      that.getSpaceList();
    },
    searchClose: function searchClose() {
      var that = this;
      that.searchText = "";
      that.page = 1;
      that.getSpaceList();
    },
    getSpaceList: function getSpaceList(isPage) {
      var that = this;
      var page = that.page;
      if (isPage) {
        page++;
      }
      var data = {
        "status": that.type
      };
      that.$Net.request({
        url: that.$API.spaceList(),
        data: {
          "searchParams": JSON.stringify(that.$API.removeObjectEmptyKey(data)),
          "limit": 10,
          "page": page,
          "order": "created",
          "token": that.token
        },
        method: "get",
        dataType: 'json',
        success: function success(res) {
          that.isLoading = 1;
          that.isLoad = 0;
          that.moreText = "加载更多";
          if (!isPage) {
            that.dataLoad = true;
          }
          if (res.data.code == 1) {
            var list = res.data.data;
            var spaceList = [];
            for (var i in list) {
              if (list[i].type == 0) {
                if (list[i].pic) {
                  var pic = list[i].pic;
                  list[i].picList = pic.split("||");
                } else {
                  list[i].picList = [];
                }
              }
              if (list[i].type == 2) {
                if (list[i].forwardJson.pic) {
                  var pic = list[i].forwardJson.pic;
                  list[i].forwardJson.picList = pic.split("||");
                } else {
                  list[i].forwardJson.picList = [];
                }
              }
            }
            spaceList = list;
            if (list.length > 0) {
              if (isPage) {
                that.page++;
                that.spaceList = that.spaceList.concat(spaceList);
              } else {
                that.spaceList = spaceList;
              }
            } else {
              that.moreText = "没有更多动态了";
            }
          }
        },
        fail: function fail(res) {
          that.isLoading = 1;
          that.moreText = "加载更多";
          that.isLoad = 0;
        }
      });
    },
    toLock: function toLock(id, type, index) {
      var that = this;
      var typeText = "确定要锁定动态吗？";
      if (type == 1) {
        typeText = "确定要取消锁定动态吗？";
      }
      var token = "";
      if (_index.localStorage.getItem('userinfo')) {
        var userInfo = JSON.parse(_index.localStorage.getItem('userinfo'));
        token = userInfo.token;
      }
      var data = {
        "id": id,
        "type": type,
        "token": token
      };
      uni.showModal({
        title: typeText,
        success: function success(res) {
          if (res.confirm) {
            uni.showLoading({
              title: "加载中"
            });
            that.$Net.request({
              url: that.$API.spaceLock(),
              data: data,
              header: {
                'Content-Type': 'application/x-www-form-urlencoded'
              },
              method: "post",
              dataType: 'json',
              success: function success(res) {
                setTimeout(function () {
                  uni.hideLoading();
                }, 1000);
                uni.showToast({
                  title: res.data.msg,
                  icon: 'none'
                });
                if (res.data.code == 1) {
                  that.page = 1;
                  that.getSpaceList(false);
                }
              },
              fail: function fail(res) {
                setTimeout(function () {
                  uni.hideLoading();
                }, 1000);
                uni.showToast({
                  title: "网络开小差了哦",
                  icon: 'none'
                });
              }
            });
          } else if (res.cancel) {
            console.log('用户点击取消');
          }
        }
      });
    },
    toReview: function toReview(id, type, index) {
      var that = this;
      var typeText = "确定要审核通过动态吗？";
      if (type == 0) {
        typeText = "确定要不过审动态吗？";
      }
      var token = "";
      if (_index.localStorage.getItem('userinfo')) {
        var userInfo = JSON.parse(_index.localStorage.getItem('userinfo'));
        token = userInfo.token;
      }
      var data = {
        "id": id,
        "type": type,
        "token": token
      };
      uni.showModal({
        title: typeText,
        success: function success(res) {
          if (res.confirm) {
            uni.showLoading({
              title: "加载中"
            });
            that.$Net.request({
              url: that.$API.spaceReview(),
              data: data,
              header: {
                'Content-Type': 'application/x-www-form-urlencoded'
              },
              method: "post",
              dataType: 'json',
              success: function success(res) {
                setTimeout(function () {
                  uni.hideLoading();
                }, 1000);
                uni.showToast({
                  title: res.data.msg,
                  icon: 'none'
                });
                if (res.data.code == 1) {
                  that.page = 1;
                  that.getSpaceList(false);
                }
              },
              fail: function fail(res) {
                setTimeout(function () {
                  uni.hideLoading();
                }, 1000);
                uni.showToast({
                  title: "网络开小差了哦",
                  icon: 'none'
                });
              }
            });
          } else if (res.cancel) {
            console.log('用户点击取消');
          }
        }
      });
    },
    toDelete: function toDelete(id) {
      var that = this;
      var token = "";
      if (_index.localStorage.getItem('userinfo')) {
        var userInfo = JSON.parse(_index.localStorage.getItem('userinfo'));
        token = userInfo.token;
      }
      var data = {
        "id": id,
        "token": token
      };
      uni.showModal({
        title: '确定要删除该动态吗',
        success: function success(res) {
          if (res.confirm) {
            uni.showLoading({
              title: "加载中"
            });
            that.$Net.request({
              url: that.$API.spaceDelete(),
              data: data,
              header: {
                'Content-Type': 'application/x-www-form-urlencoded'
              },
              method: "get",
              dataType: 'json',
              success: function success(res) {
                setTimeout(function () {
                  uni.hideLoading();
                }, 1000);
                uni.showToast({
                  title: res.data.msg,
                  icon: 'none'
                });
                if (res.data.code == 1) {
                  that.page = 1;
                  that.getSpaceList(false);
                }
              },
              fail: function fail(res) {
                setTimeout(function () {
                  uni.hideLoading();
                }, 1000);
                uni.showToast({
                  title: "网络开小差了哦",
                  icon: 'none'
                });
              }
            });
          } else if (res.cancel) {
            console.log('用户点击取消');
          }
        }
      });
    },
    toInfo: function toInfo(id) {
      var that = this;
      uni.navigateTo({
        url: '/pages/space/info?id=' + id
      });
    },
    forward: function forward(id) {
      var that = this;
      uni.navigateTo({
        url: '/pages/space/post?type=2&id=' + id
      });
    },
    goShopInfo: function goShopInfo(sid) {
      var that = this;
      uni.navigateTo({
        url: '/pages/contents/shopinfo?sid=' + sid
      });
    },
    toUserContents: function toUserContents(data) {
      var that = this;
      var name = data.name;
      var title = data.name + "的信息";
      var id = data.uid;
      var type = "user";
      uni.navigateTo({
        url: '/pages/contents/userinfo?title=' + title + "&name=" + name + "&uid=" + id + "&avatar=" + encodeURIComponent(data.avatar)
      });
    },
    goContentInfo: function goContentInfo(data) {
      var that = this;
      if (data.status != "publish") {
        uni.showToast({
          title: "文章正在审核中，请稍后再试！",
          icon: 'none',
          duration: 1000,
          position: 'bottom'
        });
        return false;
      }
      uni.navigateTo({
        url: '/pages/contents/info?cid=' + data.cid + "&title=" + data.title
      });
    }
  }
};
exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["default"]))

/***/ })

},[[339,"common/runtime","common/vendor"]]]);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/manage/space.js.map