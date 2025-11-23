<template>
	<view class="user" :class="AppStyle">
		<view class="header" :style="[{height:CustomBar + 'px'}]">
			<view class="cu-bar bg-white" :style="{'height': CustomBar + 'px','padding-top':StatusBar + 'px'}">
				<view class="action" @tap="back">
					<text class="cuIcon-back"></text>
				</view>
				<view class="content text-bold" :style="[{top:StatusBar + 'px'}]">
					<block v-if="postType=='edit'">编辑</block><block v-else>公告</block>管理(软件更新)
				</view>
				<!--  #ifdef H5 || APP-PLUS -->
				<block v-if="postType=='edit'">
				<view class="action" @tap="edit">
					<button class="cu-btn round bg-blue">创建</button>
				</view>
				</block>
				<block v-else>
				<view class="action" @tap="submit">
					<button class="cu-btn round bg-blue">保存</button>
				</view>
				</block>
				<!--  #endif -->
			</view>
		</view>
		<view :style="[{padding:NavBar + 'px 10px 0px 10px'}]"></view>
		<form>
			
			<view class="cu-form-group align-start">
				<view class="title">公告内容</view>
				<textarea v-model="name"  placeholder="输入公告内容"></textarea>
				</view>
			<view class="cu-form-group align-start">
				<view class="title">更新内容</view>
				<textarea v-model="versionIntro"  placeholder="输入更新内容"></textarea>
				</view>
				
					
					
			<view class="cu-form-group margin-top">
				<view class="title">更新地址</view>
				<input placeholder="wgt包/安装包地址或通用应用市场地址" name="input" v-model="versionUrl"  :adjust-position="false" :focus="false"></input>
			</view>
			<view class="cu-form-group margin-top">
				<view class="title">应用版本</view>
				<input placeholder="输入应用版本" name="input" v-model="version"  :adjust-position="false" :focus="false"></input>
			</view>
			<view class="cu-form-group margin-top">
				<view class="title">版本号</view>
				<input placeholder="输入版本号" name="input" v-model="versionCode"  :adjust-position="false" :focus="false"></input>
			</view>
			<view class="cu-form-group margin-top">
				<view class="title">强制更新</view>
				<input placeholder="是否强制更新 0代表否 1代表是" name="input" v-model="qzgx"  :adjust-position="false" :focus="false"></input>
			</view>
			<view class="cu-form-group margin-top">
				<view class="title">wgt包或者安卓包</view>
				<input placeholder="0是整包升级 1是wgt升级" name="input" v-model="wgtsj"  :adjust-position="false" :focus="false"></input>
			</view>
		</form>
		<!--加载遮罩-->
		<view class="loading" v-if="isLoading==0">
			<view class="loading-main">
				<image src="../../static/loading.gif"></image>
			</view>
		</view>
		<!--加载遮罩结束-->
	</view>
</template>

<script>
import { localStorage } from '../../js_sdk/mp-storage/mp-storage/index.js'
// #ifdef H5 || APP-PLUS 
import { pathToBase64, base64ToPath } from '../../js_sdk/mmmm-image-tools/index.js'
// #endif
export default {
	data() {
		return {
			StatusBar: this.StatusBar,
			CustomBar: this.CustomBar,
			NavBar:this.StatusBar +  this.CustomBar,
			AppStyle:this.$store.state.AppStyle,
			
			modalName:"",
			token:"",
			name:"",
			version:"",
			versionIntro:"",
			versionUrl:"",
			versionCode:'',
			qzgx:'',
			wgtsj:'',
			
			
			
			postType:'add',
			
			isLoading:1,
			
		}
	},
	onPullDownRefresh(){
		var that = this;
		
	},
	onShow(){
		var that = this;
		
		// #ifdef APP-PLUS
		plus.navigator.setStatusBarStyle("dark")
		// #endif
		
	},
	onLoad(res) {
		var that = this;
		// #ifdef APP-PLUS || MP
		that.NavBar = this.CustomBar;
		// #endif
		if(localStorage.getItem('token')){
			
			that.token = localStorage.getItem('token');
		}
		that.gonggaoxx()
	},
	methods: {
		total(days,price){
			var that = this;
			if(days!=""){
				var total = days * price;
				return total;
			}else{
				return 0;
			}
			
		},
		showModal(e) {
			this.modalName = e.currentTarget.dataset.target
		},
		hideModal(e) {
			this.modalName = null
		},
		RadioChange(e) {
			this.urltype = e.detail.value;
			this.modalName = null;
		},
		back(){
			uni.navigateBack({
				delta: 1
			});
		},
		isRealNum(val){
		　　if(val === "" || val ==null){
		        return false;
		　　}
		   if(!isNaN(val)){　　　　
		　　　 return true;
		　　}
		
		　else{
		　　　　return false;
		　　}
		},
		limit(value,num){
		  var that = this;
		  if(that.isRealNum(value)){
		    var newNum = value.toString();
		    if(newNum.indexOf(".")!=-1){
		      var arrbuy = newNum.split(".");
		      var val1 = arrbuy[0];
		      var val2 = arrbuy[1];
		      if(val2.length > num){
		        val2 = val2.slice(0, num);
		      }
		      newNum = Number(val1)+"."+val2;
		      value = newNum;
		    }
		  }else{
		    value = value.substr(0, value.length - 1);
		    if(that.isRealNum(value)){
		      value=value;
		    }else{
		      value="";
		    }
		
		  }
		  return value;
		},
		gonggaoxx(id){
			var that = this;
			var data = {
				"id":id,
			}
			
			that.$Net.request({
				url: that.$API.gonggaoxx(),
				data:data,
				header:{
					'Content-Type':'application/x-www-form-urlencoded'
				},
				method: "get",
				dataType: 'json',
				success: function(res) {
					if(res.data.code==1){
						var groupInfo = res.data.data;
						that.name = groupInfo.gonggao;
						that.version = groupInfo.version;
						that.versionIntro = groupInfo.versionIntro;
						that.versionUrl = groupInfo.versionUrl;
						that.versionCode = groupInfo.versionCode;
						that.qzgx = groupInfo.qzgx;
						that.wgtsj = groupInfo.wgtsj;
					}
				},
				fail: function(res) {
				}
			});
		},
		submit(){
			var that = this;
			// if (that.name == ""||that.avatar == "") {
			// 	uni.showToast({
			// 		title:"请完成表单填写",
			// 		icon:'none',
			// 		duration: 1000,
			// 		position:'bottom',
			// 	});
			// 	return false
			// }
			var data = {
				'gonggao':that.name,
				'version':that.version,
				'versionIntro':that.versionIntro,
				'versionUrl':that.versionUrl,
				'versionCode':that.versionCode,
				'qzgx':that.qzgx,
				'wgtsj':that.wgtsj,
				"token":that.token,
			}
			uni.showLoading({
				title: "加载中"
			});
			that.$Net.request({
				
				url: that.$API.gonggao(),
				data:that.$API.removeObjectEmptyKey(data),
				header:{
					'Content-Type':'application/x-www-form-urlencoded'
				},
				method: "get",
				dataType: 'json',
				success: function(res) {
					setTimeout(function () {
						uni.hideLoading();
					}, 1000);
					uni.showToast({
						title: res.data.msg,
						icon: 'none'
					})
					if(res.data.code==1){
						var timer = setTimeout(function() {
							that.back();
						}, 1000)
						
					}
				},
				fail: function(res) {
					setTimeout(function () {
						uni.hideLoading();
					}, 1000);
					uni.showToast({
						title: "网络开小差了哦",
						icon: 'none'
					})
					uni.stopPullDownRefresh()
				}
			})
		},
		
		
		
		
		
	},
}
</script>

<style>
</style>
