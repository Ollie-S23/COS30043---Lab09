<template>
    <div class="container">
        <h1 class="col-12 d-flex justify-content-center">Lab 09. Pagination</h1>
        <div class="row g-2 mb-3">
            <div class="col">
                <input type="text" class="form-control" placeholder="Search by Code..." v-model="searchCode">
            </div>
            <div class="col">
                <input type="text" class="form-control" placeholder="Search by Description..." v-model="searchDesc">
            </div>
            <div class="col">
                <input type="text" class="form-control" placeholder="Search by CP..." v-model="searchCp">
            </div>
            <div class="col">
                <input type="text" class="form-control" placeholder="Search by Type..." v-model="searchType">
            </div>
        </div>
        <div class="mb-3">
            <label for="rowsSelect" class="form-label me-2">Number of rows:</label>
            <select id="rowsSelect" class="form-select d-inline-block w-auto" v-model="rowsPerPage">
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="all">All</option>
            </select>
        </div>

        <div class="table-responsive">
            <table class="table table-striped table-hover">
                <caption>Units</caption>
                <thead class="table-dark">
                    <tr>
                        <th>Code</th>
                        <th>Description</th>
                        <th>CP</th>
                        <th>Type</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="unit in pagedUnits" :key="unit.code">
                        <td>{{ unit.code }}</td>
                        <td>{{ unit.desc }}</td>
                        <td>{{ unit.cp }}</td>
                        <td>{{ unit.type }}</td>
                    </tr>
                    <tr v-if="pagedUnits.length === 0">
                        <td colspan="4" class="text-center text-muted">No units found.</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <Paginate
            v-if="pageCount > 1"
            :page-count="pageCount"
            :page-range="3"
            :margin-pages="2"
            :click-handler="clickCallback"
            :prev-text="'Prev'"
            :next-text="'Next'"
            :container-class="'pagination'"
            :page-class="'page-item'"
            :page-link-class="'page-link'"
            :prev-class="'page-item'"
            :prev-link-class="'page-link'"
            :next-class="'page-item'"
            :next-link-class="'page-link'"
            :force-page="currentPage"
        />
    </div>
</template>

<script>
import Paginate from 'vuejs-paginate-next';

export default {
    name: 'page',
    components: { Paginate },
    data() {
        return {
            units: [],
            searchCode: '',
            searchDesc: '',
            searchCp: '',
            searchType: '',
            rowsPerPage: 5,
            currentPage: 1
        };
    },
    mounted() {
        fetch('./units.json')
            .then(response => response.json())
            .then(data => {
                this.units = data;
            })
            .catch(error => {
                this.err = error;
            });
    },
    computed: {
        filteredUnits() {
            return this.units.filter(unit =>
                unit.code.toLowerCase().includes(this.searchCode.toLowerCase()) &&
                unit.desc.toLowerCase().includes(this.searchDesc.toLowerCase()) &&
                unit.cp.toString().includes(this.searchCp) &&
                unit.type.toLowerCase().includes(this.searchType.toLowerCase())
            );
        },
        pageCount() {
            if (this.rowsPerPage === 'all') return 1;
            return Math.ceil(this.filteredUnits.length / parseInt(this.rowsPerPage));
        },
        pagedUnits() {
            if (this.rowsPerPage === 'all') return this.filteredUnits;
            const rpp = parseInt(this.rowsPerPage);
            const start = (this.currentPage - 1) * rpp;
            return this.filteredUnits.slice(start, start + rpp);
        }
    },
    watch: {
        searchCode() { this.currentPage = 1; },
        searchDesc() { this.currentPage = 1; },
        searchCp() { this.currentPage = 1; },
        searchType() { this.currentPage = 1; },
        rowsPerPage() {
            this.currentPage = 1;
        }
    },
    methods: {
        clickCallback(pageNum) {
            this.currentPage = pageNum;
        }
    }
};
</script>

<style scoped>
caption {
    caption-side: top;
}
</style>
