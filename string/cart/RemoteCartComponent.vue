<template>
    <div style="height: 100%; position: relative;" ref="container">
        <RemoteLocalLoader :show="loading || loadError" />
    </div>
</template>

<script>
import React from 'react';
import ReactDOM from 'react-dom/client';

import RemoteLocalLoader from '@/components/remote-components/RemoteLocalLoader.vue';
import { getRoute } from '@/helper/get-route';
import { HELP_DOC_URL } from '@/helper/constants';
import { GET_COMPANY_PROFILE } from '@/store/getters.type';

import AppSettingService from '@/services/admin/admin-settings.service';
import AdminTaxationService from '@/services/admin/taxation.service';
import AdminHSNService from '@/services/admin/admin-hsn.service';
import { FETCH_APP_FEATURES, UPDATE_APP_FEATURES } from '@/store/action.type';
import { ADMIN_FETCH_APPLICATION_CONFIG } from '@/store/admin/action.type';

export default {
    name: 'RemoteCartWrapper',
    components: { RemoteLocalLoader },
    data() {
        return {
            loading: true,
            loadError: false,
            root: null,
        };
    },
    async mounted() {
        try {
            const mod = await import('reactRemote/CartRemote');
            const CartRemote = mod.default;

            // Bridge: expose the same host-side capabilities expected by the local Vue cart page
            const fetchAppFeatures = async () => {
                const res = await this.$store.dispatch(FETCH_APP_FEATURES);
                return res?.feature || {};
            };
            const updateAppFeatures = async (feature) => {
                return await this.$store.dispatch(UPDATE_APP_FEATURES, { feature });
            };
            const fetchAppConfig = async () => {
                const res = await this.$store.dispatch(ADMIN_FETCH_APPLICATION_CONFIG);
                return res?.data || {};
            };
            const patchAppConfig = async (cart) => {
                return await AppSettingService.patchAppConfiguration({ cart });
            };

            // Taxation bridges
            const fetchTaxRules = async (payload) => {
                const res = await AdminTaxationService.fetchTaxRules(payload);
                return res?.data || {};
            };
            const getTaxRuleVersions = async (ruleId, data) => {
                const res = await AdminTaxationService.getTaxRuleVersions(ruleId, data);
                return res?.data || null;
            };
            const getLocationDetails = async (params) => {
                const res = await AdminTaxationService.getLocationDetails(params);
                return res?.data || [];
            };

            // SAC/HSN bridges
            const getAllHsCodes = async (params) => {
                const { data } = await AdminHSNService.getAllHsnCodes(params);
                return data || {};
            };
            const createHsCode = async (payload) => {
                const res = await AdminHSNService.createHsCode(payload);
                return res?.data || null;
            };

            const goToRuleCreationPage = () => {
                try {
                    const route = this.$router.resolve({ name: 'create-taxation' });
                    window.open(route && route.href ? route.href : '/admin/settings/taxation/create', '_blank');
                } catch (_) { }
            };

            this.root = ReactDOM.createRoot(this.$refs.container);
            this.root.render(
                React.createElement(CartRemote, {
                    // Store bridges
                    fetchAppFeatures,
                    updateAppFeatures,
                    fetchAppConfig,
                    patchAppConfig,

                    // Taxation bridges
                    fetchTaxRules,
                    getTaxRuleVersions,
                    getLocationDetails,

                    // HSN/SAC bridges
                    getAllHsCodes,
                    createHsCode,

                    // Routing & help
                    onCancel: () => {
                        try {
                            this.$router.push(`${getRoute(this.$route)}/settings`);
                        } catch (_) { }
                    },
                    goToRuleCreationPage,
                    helpSlug: 'cart',
                    helpDocsURLs: HELP_DOC_URL,

                    appId: (this.$route && this.$route.params && (this.$route.params.application_id || this.$route.params.appId || this.$route.params.id))
                        || (this.$route && this.$route.query && (this.$route.query.app_id || this.$route.query.application_id))
                        || undefined,

                    // Country & currency for SAC and slab displays
                    companyCountryCode: (this.$store.getters && this.$store.getters[GET_COMPANY_PROFILE]
                        && this.$store.getters[GET_COMPANY_PROFILE].business_country_info
                        && this.$store.getters[GET_COMPANY_PROFILE].business_country_info.country_code) || undefined,
                    currencySymbol: (this.$store.getters && this.$store.getters[GET_COMPANY_PROFILE]
                        && this.$store.getters[GET_COMPANY_PROFILE].business_country_info
                        && this.$store.getters[GET_COMPANY_PROFILE].business_country_info.currency
                        && this.$store.getters[GET_COMPANY_PROFILE].business_country_info.currency.symbol) || undefined,
                })
            );

            this.loading = false;
        } catch (err) {
            // eslint-disable-next-line no-console
            console.error('[Remote Load Error]: Failed to load CartRemote:', err);
            this.loadError = true;
            this.loading = false;
        }
    },
    beforeDestroy() {
        if (this.root) this.root.unmount();
    },
};
</script>

<style lang="less" scoped>
@import '@/pages/admin/less/page-ui.less';
</style>
