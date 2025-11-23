<template>
	<view class="user" :class="AppStyle">
		<view class="header" :style="[{height:CustomBar + 'px'}]">
			<view class="cu-bar bg-white" :style="{'height': CustomBar + 'px','padding-top':StatusBar + 'px'}">
				<view class="action" @tap="back">
					<text class="cuIcon-back"></text>
				</view>
				<view class="content text-bold" :style="[{top:StatusBar + 'px'}]">
					关于
				</view>
				<view class="action">
				</view>
			</view>
		</view>
		<view :style="[{padding:NavBar + 'px 10px 0px 10px'}]"></view>
		<view class="cu-list menu margin-top">
			<view class="cu-item" @tap="toPage('关于平台',aboutme)">
				<view class="content">
					<text class=""></text>
					<text>介绍</text>
				</view>
				<view class="action">
					<text class="cuIcon-right"></text>
				</view>
			</view>
			<view class="cu-item" @tap="toWeb">
				<view class="content">
					<text class=""></text>
					<text>用户协议</text>
				</view>
				<view class="action">
					<text class="cuIcon-right"></text>
				</view>
			</view>
			<!--  #ifdef APP-PLUS -->
			<view class="cu-item" @tap="gonggaoxx(true)">
				<view class="content">
					<text>检查更新</text>
				</view>
				<view class="action">
					<text class="text-gray" v-if="Update==0">{{wgtVer}}</text>
					<text class="update-tips bg-red"  v-if="Update==1">News</text>
					<text class="cuIcon-right"></text>
				</view>
			</view>
			<!--  #endif -->
		</view>
		<!-- <view class="logout" v-if="token!=''" @tap="logout"> -->
			<!-- <view class="logout-main"> -->
				<!-- <text class="text-red">退出登录</text> -->
			</view>
			
			
			
			</view>
			</view>
		</view>
		
	</view>
</template>
<script>
	import waves from '@/components/xxley-waves/waves.vue';
	import { localStorage } from '../../js_sdk/mp-storage/mp-storage/index.js'
	export default {
		data() {
			return {
				StatusBar: this.StatusBar,
				CustomBar: this.CustomBar,
				NavBar:this.StatusBar +  this.CustomBar,
				AppStyle:this.$store.state.AppStyle,
				aboutme:this.$API.GetAboutme(),
				
				Update:0,
				wgtVer:'',
				gg:{
					"id":1
				},
				
			}
		},
		onShow(){
			var that = this;
			// #ifdef APP-PLUS
			
			plus.navigator.setStatusBarStyle("dark")
			that.isUpdate(false);
			that.gonggaoxx()
			// #endif
			if(localStorage.getItem('userinfo')){
				
				that.userInfo = JSON.parse(localStorage.getItem('userinfo'));
				//that.userInfo.style = "background-image:url("+that.userInfo.avatar+");"
			}
		},
		
		onLoad() {
			var that = this;
			// #ifdef APP-PLUS || MP
			that.NavBar = this.CustomBar;
			// #endif
			
		},
		methods:{
			back(){
				uni.navigateBack({
					delta: 1
				});
			},
			toPage(title,cid){
				var that = this;
				
				uni.navigateTo({
				    url: '/pages/contents/info?cid='+cid+"&title="+title
				});
			},
			toWeb(){
				var that = this;
				uni.navigateTo({
					url: '/pages/user/agreement'
				});
				
			},
			isUpdate(Status) {
				var that = this;
				plus.runtime.getProperty(plus.runtime.appid, function(inf) {
					
					that.wgtVer = inf.version //获取当前版本号
					that.versionCode = inf.versionCode;
					// var version = inf.versionCode;
					// that.$Net.request({
					// 	url: that.$API.GetUpdateUrl(),
					// 	method: 'get',
					// 	success: function(res) {
					// 		var versionCode = res.data.versionCode;
					// 		// that.versionUrl =  res.data.versionUrl;
					// 		if(Status){
					// 			uni.showToast({
					// 				title:"检测完成",
					// 				icon:'none',
					// 				duration: 1000,
					// 				position:'bottom',
					// 			});
								
					// 		}
					// 		if(versionCode > version){
					// 			console.log("有更新");
					// 			that.Update=1;
					// 			if(Status){
					// 				// #ifdef APP-PLUS
									
					// 					uni.navigateTo({
					// 					    url: '/uni_modules/rt-uni-update/components/rt-uni-update/rt-uni-update'
					// 					});
									
					// 				// #endif
					// 			}
					// 		}
							
					// 	},
					// 	fail:function(res){
							
					// 	}
					// })
					
				})
			},
			gonggaoxx(Status){
							var that = this;
							
							that.$Net.request({
								url: that.$API.gonggaoxx(),
								data:that.gg,
								header:{
									'Content-Type':'application/x-www-form-urlencoded'
								},
								method: "get",
								dataType: 'json',
								success: function(res) {
									if(res.data.code==1){
										var groupInfo = res.data.data;
										var versionCode = groupInfo.versionCode;
										// that.name = groupInfo.gonggao;
										// that.version = groupInfo.version;
										// that.versionIntro = groupInfo.versionIntro;
										// that.versionUrl = groupInfo.versionUrl;
										// that.versionCode = groupInfo.versionCode;
										// that.qzgx = groupInfo.qzgx;
										// that.wgtsj = groupInfo.wgtsj;
										if(Status){
											uni.showToast({
												title:"检测完成",
												icon:'none',
												duration: 1000,
												position:'bottom',
											});
											
										}
										if(versionCode > that.versionCode){
											console.log("有更新");
											that.Update=1;
											if(Status){
												// #ifdef APP-PLUS
												
													uni.navigateTo({
													    url: '/uni_modules/rt-uni-update/components/rt-uni-update/rt-uni-update'
													});
												
												// #endif
											}
										}
										 
									}
								},
								fail: function(res) {
								}
							})
								
						},
			toGithub(){
				var that = this;
				var url = that.$API.GetGithubUrl();
				// #ifdef APP-PLUS
				plus.runtime.openURL(url) 
				// #endif
				// #ifdef H5
				window.open(url)
				// #endif
			}
		},
	}
</script>

<style>
</style>
