import {AppOperation} from './../../index';
import {CUSTOMER_TYPE} from '../../types';

export default (appOperation) => ({
    get_profile: () =>
        appOperation.get('profile/get-profile', undefined, undefined, CUSTOMER_TYPE),
    get_home_feeds: (category, hobbies, city,minAge, maxAge, gender, radius) =>
        appOperation.get(`profile/get-next-user?category=${category}&query=${hobbies}&city=${city}&minAge=${minAge}&maxAge=${maxAge}&gender=${gender}&radius=${radius}`, undefined, undefined, CUSTOMER_TYPE),
    get_conversation: () =>
        appOperation.get('conversation/get-conversations', undefined, undefined, CUSTOMER_TYPE),
    get_location: (id) =>
        appOperation.get(`profile/search-locations?q=${id}`, undefined, undefined, CUSTOMER_TYPE),
    get_superlikes_list: () =>
        appOperation.get(`profile/super-likes-list`, undefined, undefined, CUSTOMER_TYPE),
    get_messages: (id) =>
        appOperation.get(`conversation/get-messages/${id}`, undefined, undefined, CUSTOMER_TYPE),
    get_matches: (id) =>
        appOperation.get(`profile/get-matches?filterType=${id}`, undefined, undefined, CUSTOMER_TYPE),
    get_public_profile: (id) =>
        appOperation.get(`profile/user-public-profile/${id}`, undefined, undefined, CUSTOMER_TYPE),
    give_super_like: (id) =>
        appOperation.post(`profile/give-super-like/${id}`, {}, CUSTOMER_TYPE),
    give_like: (id) =>
        appOperation.post(`profile/give-like/${id}`, {}, CUSTOMER_TYPE),
    upload_user_images: (data) =>
        appOperation.post(`profile/upload-profile-image`, data, CUSTOMER_TYPE),
    create_profile: (data) =>
        appOperation.post(`profile/create-profile`, data, CUSTOMER_TYPE),
    remove_profile_picture: (id, formData) =>
        appOperation.post(`profile/replace-image/${id}`, formData, CUSTOMER_TYPE),
});