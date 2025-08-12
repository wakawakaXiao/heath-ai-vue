/**
 * 邀请链接解析工具
 * 解析后端生成的混淆邀请链接
 * 支持格式：?ref=BASE64_DATA&sig=SIGNATURE&t=TIMESTAMP
 * @returns {string|null} 邀请码或null
 */
export function handleInviteLink() {
	try {
		const url = window.location.href;
		const urlObj = new URL(url);

		// 获取混淆邀请链接的必要参数
		const ref = urlObj.searchParams.get('ref');
		const sig = urlObj.searchParams.get('sig');
		const timestamp = urlObj.searchParams.get('t');

		// 如果没有混淆参数，尝试简单格式
		if (!ref || !sig || !timestamp) {
			// 降级到简单格式支持（注意：这里不使用ref参数，避免与混淆格式冲突）
			const simpleInviteCode = urlObj.searchParams.get('invite') ||
				urlObj.searchParams.get('code');

			if (simpleInviteCode) {
				localStorage.setItem('invite_code', simpleInviteCode);
				console.log('✅ 简单邀请码已存储:', simpleInviteCode);
				return simpleInviteCode;
			}
			return null;
		}

		// 检查时间戳是否过期（24小时内有效）
		const currentTime = Date.now();
		const linkTime = parseInt(timestamp);
		const timeDiff = currentTime - linkTime;
		const maxAge = 24 * 60 * 60 * 1000; // 24小时

		if (timeDiff > maxAge) {
			console.warn('邀请链接已过期');
			return null;
		}

		// 解码Base64数据
		let decodedData;
		try {
			decodedData = atob(ref);
		} catch (e) {
			console.error('Base64解码失败:', e);
			return null;
		}

		// 解析数据：邀请码|时间戳|盐值
		const parts = decodedData.split('|');
		if (parts.length !== 3) {
			console.warn('邀请链接数据格式错误');
			return null;
		}

		const [inviteCode, dataTimestamp, salt] = parts;

		// 验证时间戳一致性
		if (parseInt(dataTimestamp) !== parseInt(timestamp)) {
			console.warn('邀请链接时间戳不一致');
			return null;
		}

		// 注意：这里不验证签名，因为前端无法获取密钥
		// 签名验证应该在后端进行

		// 存储邀请码
		localStorage.setItem('invite_code', inviteCode);
		console.log('✅ 混淆邀请码已存储:', inviteCode);
		return inviteCode;

	} catch (error) {
		console.error('解析邀请链接失败:', error);
		return null;
	}
}